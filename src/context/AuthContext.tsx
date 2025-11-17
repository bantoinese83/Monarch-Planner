"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CheckCircleIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/solid";
import toast from "react-hot-toast";
import type { AuthUser, LoginPayload } from "@/types";
import { apiClient } from "@/lib/api";
import { usePersistedState } from "@/hooks/usePersistedState";

type AuthContextValue = {
  user?: AuthUser;
  token?: string;
  authenticating: boolean;
  ready: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = "monarch.session";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = usePersistedState<{ token?: string }>(
    STORAGE_KEY,
    {},
  );
  const [user, setUser] = useState<AuthUser>();
  const [authenticating, setAuthenticating] = useState(true);

  useEffect(() => {
    const hydrate = async () => {
      if (!session.token) {
        setAuthenticating(false);
        return;
      }
      try {
        const data = await apiClient.me(session.token);
        setUser(data.user);
        setSession({ token: data.session.token });
      } catch (error) {
        console.warn("Failed to hydrate session", error);
        setSession({});
      } finally {
        setAuthenticating(false);
      }
    };
    hydrate();
  }, [session.token, setSession]);

  const login = useCallback(
    async (payload: LoginPayload) => {
      try {
        setAuthenticating(true);
        const data = await apiClient.login(payload);
        setUser(data.user);
        setSession({ token: data.session.token });
        toast.success("Welcome back", {
          icon: <CheckCircleIcon className="h-5 w-5 text-monarch-300" />,
        });
      } catch (error) {
        console.error(error);
        toast.error("Invalid credentials");
        throw error;
      } finally {
        setAuthenticating(false);
      }
    },
    [setSession],
  );

  const logout = useCallback(() => {
    setUser(undefined);
    setSession({});
    toast.success("Signed out", {
      icon: <ArrowRightOnRectangleIcon className="h-5 w-5 text-monarch-300" />,
    });
  }, [setSession]);

  const value = useMemo(
    () => ({
      user,
      token: session.token,
      authenticating,
      ready: !authenticating,
      login,
      logout,
    }),
    [user, session.token, authenticating, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
