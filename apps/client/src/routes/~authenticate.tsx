import { createFileRoute, redirect } from "@tanstack/react-router";
import { stytch } from "@/integrations/stytch";
import { AuthPage } from "./auth-page";

export const Route = createFileRoute("/authenticate")({
  beforeLoad: () => {
    if (stytch.session.getSync()) throw redirect({ to: "/" });
  },
  component: () => <AuthPage />,
});
