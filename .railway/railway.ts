import { defineRailway, github, preserve, project, service } from "railway/iac";

// Railway stores this setup, so a change here only takes effect after `railway config apply`.
// preserve() keeps a value that was entered in Railway, so it never appears in this repo.
export default defineRailway(() => {
  const repo = github("udAIan/mutants-work", { branch: "main" });

  const server = service("server", {
    source: repo,
    build: {
      builder: "RAILPACK",
      buildCommand: "pnpm --filter server... build",
      watchPatterns: ["/apps/server/**", "/apps/database/**", ...SHARED_PATHS],
    },
    start: "cd apps/server && pnpm start",
    healthcheck: "/health",
    // California, close to the database in Oregon.
    replicas: { "us-west2": 1 },
    domains: [{ domain: "api.mutants.work", port: 3010 }],
    env: {
      PORT: "3010",
      DATABASE_URL: preserve(),
      CLIENT_ORIGIN: "https://mutants.work",
      STYTCH_PROJECT_ID: preserve(),
      STYTCH_SECRET: preserve(),
      ALLOWED_MEMBER_ID: preserve(),
    },
  });

  // Builds the website, sends it to Cloudflare Pages, then stops.
  const client = service("client", {
    source: repo,
    build: {
      builder: "RAILPACK",
      buildCommand: "pnpm --filter client... build",
      watchPatterns: ["/apps/client/**", ...SHARED_PATHS],
    },
    start:
      "cd apps/client && pnpm dlx wrangler@4.177.0 pages deploy dist --project-name=mutants-work --branch=main",
    env: {
      VITE_API_URL: "https://api.mutants.work",
      VITE_STYTCH_PUBLIC_TOKEN: preserve(),
      CLOUDFLARE_ACCOUNT_ID: preserve(),
      CLOUDFLARE_API_TOKEN: preserve(),
    },
  });

  return project("mutants-work", { resources: [server, client] });
});

const SHARED_PATHS = [
  "/.nvmrc",
  "/package.json",
  "/pnpm-lock.yaml",
  "/pnpm-workspace.yaml",
];
