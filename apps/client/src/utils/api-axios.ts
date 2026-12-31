import axios from "axios";
import { signOut, stytch } from "@/integrations/stytch";

// For every server route that needs sign-in.
export const apiAxios = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

apiAxios.interceptors.request.use((config) => {
  const sessionJwt = stytch.session.getTokens()?.session_jwt;

  if (sessionJwt) {
    config.headers.Authorization = `Bearer ${sessionJwt}`;
  }

  return config;
});

apiAxios.interceptors.response.use(undefined, async (error) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    await signOut();
    // The page is about to reload, so don't show an error first.
    return new Promise(() => {});
  }

  return Promise.reject(error);
});
