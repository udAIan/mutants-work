# Repository Instructions

## Secrets

- This repo is public. Never put real keys, private data or business details in it.
- Real keys go in `.env`, which git ignores.
- After cloning, run `brew install gitleaks` and `pnpm install` to turn on the secret checks.
- Never skip or loosen the checks without the user's yes.
- If a key leaks, tell the user to cancel it before anything else.
