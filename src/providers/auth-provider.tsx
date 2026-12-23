"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import type { AuthUser } from "@/schemas/auth/login.schema";
import { restoreSession } from "@/services/auth/session";

type AuthState = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  checking: boolean;
  unavailable: boolean;
};

export const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    restoreSession()
      .then((current) => {
        if (active) setUser(current);
      })
      .catch(() => {
        if (active) setUnavailable(true);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        checking,
        unavailable,
        setUser: (current) => {
          setUnavailable(false);
          setUser(current);
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
