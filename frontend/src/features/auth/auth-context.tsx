import { createContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/services/api";
import { authStorage } from "@/services/storage";
import type { AuthResponse, AuthUser, LoginPayload, SignupPayload } from "@/types/api";

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isInitializing: boolean;
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  signup: (payload: SignupPayload) => Promise<AuthResponse>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function applyAuth(
  response: AuthResponse,
  setUser: (user: AuthUser | null) => void,
  setToken: (token: string | null) => void,
) {
  authStorage.setToken(response.access_token);
  setToken(response.access_token);
  setUser(response.user);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => authStorage.getToken());
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      if (!token) {
        setIsInitializing(false);
        return;
      }

      try {
        const nextUser = await api.getCurrentUser(token);
        if (active) {
          setUser(nextUser);
        }
      } catch {
        authStorage.clearToken();
        if (active) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) {
          setIsInitializing(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, [token]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isInitializing,
      login: async (payload) => {
        const response = await api.login(payload);
        applyAuth(response, setUser, setToken);
        return response;
      },
      signup: async (payload) => {
        const response = await api.signup(payload);
        applyAuth(response, setUser, setToken);
        return response;
      },
      logout: () => {
        authStorage.clearToken();
        setToken(null);
        setUser(null);
      },
    }),
    [isInitializing, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
