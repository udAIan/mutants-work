import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const DATABASE_URL = process.env.DATABASE_URL?.trim();
if (!DATABASE_URL) throw new Error("DATABASE_URL is required");

const pool = new Pool({ connectionString: DATABASE_URL });

// Without this, a database restart crashes the server. The pool reconnects on the next query.
pool.on("error", (error) => {
  // eslint-disable-next-line no-console
  console.error(error);
});

export const db = drizzle({ client: pool });
