"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import { SplashScreen } from "@/components/brand/splash-screen";
import { toast } from "@/components/smoothui/toast";
import type { AuthUser } from "@/schemas/auth/login.schema";
import { restoreSession } from "@/services/auth/session";

type AuthState = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
};

export const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    restoreSession()
      .then((current) => {
        if (active) setUser(current);
      })
      .catch(() => {
        if (active)
          toast.error("Could not check your session. Please sign in again.");
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (checking) return <SplashScreen />;

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
