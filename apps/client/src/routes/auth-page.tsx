import { useEffect } from "react";
import {
  AuthFlowType,
  B2BProducts,
  StytchB2B,
  StytchB2BProvider,
  useStytchMemberSession,
  type StytchB2BUIConfig,
} from "@stytch/react/b2b";
import { useNavigate } from "@tanstack/react-router";
import { stytch } from "@/integrations/stytch";

export const AuthPage = () => (
  <StytchB2BProvider stytch={stytch}>
    <RedirectWhenSignedIn />
    <main className="flex min-h-svh items-center justify-center p-6">
      <StytchB2B config={STYTCH_CONFIG} />
    </main>
  </StytchB2BProvider>
);

// Stytch finishes sign-in after the page has loaded, so the redirect has to wait for it here.
const RedirectWhenSignedIn = () => {
  const navigate = useNavigate();
  const { session } = useStytchMemberSession();

  useEffect(() => {
    if (session) {
      void navigate({ to: "/", replace: true });
    }
  }, [navigate, session]);

  return null;
};

const STYTCH_CONFIG = {
  authFlowType: AuthFlowType.Discovery,
  products: [B2BProducts.emailMagicLinks],
  emailMagicLinksOptions: {
    discoveryRedirectURL: `${window.location.origin}/authenticate`,
  },
  sessionOptions: { sessionDurationMinutes: 60 * 24 * 30 },
  directLoginForSingleMembership: {
    status: true,
    ignoreInvites: true,
    ignoreJitProvisioning: true,
  },
  disableCreateOrganization: true,
} satisfies StytchB2BUIConfig;
