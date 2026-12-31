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

Then start everything:

```
pnpm dev
```

Open http://localhost:5180.
