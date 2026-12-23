"use client";

import { useState } from "react";
import SmoothButton from "@/components/smoothui/smooth-button";
import { toast } from "@/components/smoothui/toast";
import { useAuth } from "@/hooks/use-auth";
import { logout } from "@/services/auth/session";

export function SignedIn() {
  const { user, setUser } = useAuth();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    try {
      await logout();
      setUser(null);
    } catch {
      toast.error("Could not sign out. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="px-5 pb-5">
      <div role="status">
        <h1 className="text-2xl font-semibold tracking-tight">Signed in</h1>
        <p className="mt-1 break-all text-sm text-muted-foreground">
          {user?.email}
        </p>
      </div>
      <SmoothButton
        className="mt-5 w-full"
        loading={busy}
        onClick={signOut}
        type="button"
      >
        Sign out
      </SmoothButton>
    </div>
  );
}
