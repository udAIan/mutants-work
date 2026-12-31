import type { RequestHandler } from "express";
import { StytchError } from "stytch";
import { stytchClient } from "../stytch.js";

// Only this person can use the app. A member ID can't be reused by someone
// else, and unlike an email, it isn't personal data.
const ALLOWED_MEMBER_ID = process.env.ALLOWED_MEMBER_ID?.trim();
if (!ALLOWED_MEMBER_ID) throw new Error("ALLOWED_MEMBER_ID is required");

export const requireAuth: RequestHandler = async (req, res, next) => {
  const authorization = req.header("authorization");
  const sessionJwt = authorization?.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length).trim()
    : undefined;

  if (!sessionJwt) {
    res.status(401).json(UNAUTHORIZED_RESPONSE);
    return;
  }

  try {
    const { member_session } = await stytchClient.sessions.authenticateJwt({
      session_jwt: sessionJwt,
    });

    if (member_session.member_id !== ALLOWED_MEMBER_ID) {
      res.status(403).json({
        error: "Forbidden",
        message: "This account does not have access.",
      });
      return;
    }

    next();
  } catch (error) {
    if (
      error instanceof StytchError &&
      error.status_code >= 400 &&
      error.status_code < 500 &&
      error.status_code !== 429
    ) {
      // Wrong Stytch keys also end up here, so the log has to say why.
      // eslint-disable-next-line no-console
      console.error(error);
      res.status(401).json(UNAUTHORIZED_RESPONSE);
      return;
    }

    next(error);
  }
};

const UNAUTHORIZED_RESPONSE = {
  error: "Unauthorized",
  message: "Please sign in again.",
};
