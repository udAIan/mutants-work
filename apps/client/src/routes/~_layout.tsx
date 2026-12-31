import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { isAxiosError } from "axios";
import { signOut, stytch } from "@/integrations/stytch";
import { Button } from "@/shadcn/components/button";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/shadcn/components/sidebar";
import { apiAxios } from "@/utils/api-axios";
import { AppSidebar } from "./app-sidebar";

export const Route = createFileRoute("/_layout")({
  beforeLoad: () => {
    if (!stytch.session.getSync()) throw redirect({ to: "/login" });
  },
  component: () => <AppLayout />,
});

const AppLayout = () => {
  // The server decides who has access.
  const access = useQuery({
    queryKey: ["session"],
    retry: false,
    queryFn: async () => {
      await apiAxios.get("/session");
      return true;
    },
  });

  if (!access.data) {
    return (
      <main className="flex min-h-svh flex-col items-center justify-center gap-4">
        {access.isError && (
          <>
            <p>
              {isAxiosError(access.error) &&
              access.error.response?.status === 403
                ? "This account does not have access."
                : "Can't reach the server. Try again."}
            </p>
            <Button variant="outline" onClick={() => void signOut()}>
              Sign out
            </Button>
          </>
        )}
      </main>
    );
  }

  return (
    <SidebarProvider className="h-svh min-h-0 overflow-hidden">
      <AppSidebar />
      <SidebarInset className="min-h-0 overflow-hidden">
        <header className="flex h-12 shrink-0 items-center border-b px-4">
          <SidebarTrigger />
        </header>
        <div className="min-h-0 flex-1 overflow-auto p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};
