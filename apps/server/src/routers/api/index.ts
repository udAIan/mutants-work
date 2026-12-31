import { Router } from "express";
import { requireAuth } from "../../middleware/require-auth.js";

// Every route that needs sign-in goes on this router.
export const apiRouter: Router = Router();

apiRouter.use(requireAuth);

// Lets the client check that the signed-in person has access.
apiRouter.get("/session", (_req, res) => {
  res.status(204).end();
});
