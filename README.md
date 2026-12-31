# Mutants

Manage agent skills, and control who can use them. This is an early version and isn't ready to use yet.

## Run it on your machine

You need Node 26.15.1 (`nvm install` picks it up), pnpm, Docker and [gitleaks](https://github.com/gitleaks/gitleaks).

Set it up once:

```
pnpm install
cp apps/server/.env.example apps/server/.env
cp apps/client/.env.example apps/client/.env
```

### Set up sign-in

Sign-in uses [Stytch](https://stytch.com/dashboard), and only one person can get in. In the Stytch dashboard:

1. Create a B2B project and stay in its Test environment.
2. In [Frontend SDKs](https://stytch.com/dashboard/sdk-configuration), turn on the SDK. Change the allowed domain to `http://localhost:5180`, turn off creating organizations, set the longest session to 43200 minutes (30 days), then save.
3. In [Redirect URLs](https://stytch.com/dashboard/redirect-urls), add `http://localhost:5180/authenticate` with Discovery enabled.
4. Create an organization, then add yourself to it as a member with your email.
5. Fill in `apps/server/.env` with the project ID, the secret and your member ID, and `apps/client/.env` with the public token.

## Start it

```
pnpm dev
```

Open http://localhost:5180.

## Deploy

Every merge to `main` deploys. Railway runs the server, and builds the website and sends it to Cloudflare Pages. The database is on Neon.

The setup is in `.railway/railway.ts`. After changing it, preview and apply it:

```
railway config plan
railway config apply
```
