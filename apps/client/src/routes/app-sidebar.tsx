import { Link, useMatchRoute } from "@tanstack/react-router";
import { House, LogOut } from "lucide-react";
import { signOut } from "@/integrations/stytch";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shadcn/components/sidebar";

export const AppSidebar = () => {
  const matchRoute = useMatchRoute();

  return (
    <Sidebar>
      <SidebarHeader className="px-4 text-lg font-semibold">
        Mutants
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={!!matchRoute({ to: "/" })}>
                <Link to="/">
                  <House />
                  Home
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => void signOut()}>
              <LogOut />
              Sign out
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};
