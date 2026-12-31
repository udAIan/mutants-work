import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/")({
  component: () => <p className="text-muted-foreground">Nothing here yet.</p>,
});
