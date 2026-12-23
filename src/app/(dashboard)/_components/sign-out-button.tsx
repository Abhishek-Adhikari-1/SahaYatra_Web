"use client";

import { useState } from "react";
import SmoothButton from "@/components/smoothui/smooth-button";
import { toast } from "@/components/smoothui/toast";
import { useAuth } from "@/hooks/use-auth";
import { logout } from "@/services/auth/session";

export function SignOutButton() {
  const { setUser } = useAuth();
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
    <SmoothButton loading={busy} onClick={signOut} type="button">
      Sign out
    </SmoothButton>
  );
}
