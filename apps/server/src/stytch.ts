import { B2BClient } from "stytch";

const STYTCH_PROJECT_ID = process.env.STYTCH_PROJECT_ID?.trim();
if (!STYTCH_PROJECT_ID) throw new Error("STYTCH_PROJECT_ID is required");

const STYTCH_SECRET = process.env.STYTCH_SECRET?.trim();
if (!STYTCH_SECRET) throw new Error("STYTCH_SECRET is required");

export const stytchClient = new B2BClient({
  project_id: STYTCH_PROJECT_ID,
  secret: STYTCH_SECRET,
});
