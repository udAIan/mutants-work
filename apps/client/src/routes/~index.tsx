import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import axios from "axios";

export const Route = createFileRoute("/")({
  component: () => <HomePage />,
});

const HomePage = () => {
  const health = useQuery({
    queryKey: ["health"],
    retry: false,
    queryFn: async () => {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/health`,
      );
      return data;
    },
  });

  return (
    <main className="flex min-h-svh items-center justify-center">
      {health.isPending && <p>Connecting…</p>}
      {health.isError && <p>Can't reach the server or the database.</p>}
      {health.isSuccess && <p>Server and database are connected.</p>}
    </main>
  );
};
