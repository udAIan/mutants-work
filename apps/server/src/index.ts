import "dotenv/config";
import cors from "cors";
import { db } from "database";
import { sql } from "drizzle-orm";
import express from "express";
import { errorMiddleware } from "./middleware/error-middleware.js";
import { apiRouter } from "./routers/api/index.js";

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN?.trim();
if (!CLIENT_ORIGIN) throw new Error("CLIENT_ORIGIN is required");

const PORT = Number(process.env.PORT ?? 3010);

const app = express();

app.use(cors({ origin: CLIENT_ORIGIN }));

app.get("/health", async (_req, res) => {
  await db.execute(sql`select 1`);
  res.json({ ok: true });
});

app.use("/api", apiRouter);

// Keep error middleware last, after every route and middleware that can fail.
app.use(errorMiddleware);

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server is running on http://localhost:${PORT}`);
});
