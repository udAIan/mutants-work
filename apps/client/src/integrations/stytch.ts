import { createStytchB2BClient } from "@stytch/react/b2b/headless";

export const stytch = createStytchB2BClient(
  import.meta.env.VITE_STYTCH_PUBLIC_TOKEN,
);

export const signOut = async () => {
  // Sign out here even if Stytch can't be reached.
  await stytch.session.revoke({ forceClear: true }).catch(() => undefined);
  // A full page load clears everything the session left in memory.
  window.location.href = "/login";
};
