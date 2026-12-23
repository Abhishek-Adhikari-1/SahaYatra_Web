"use client";

import { useRef } from "react";
import DotCurrent from "@/components/smoothui/dot-current";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { useAuth } from "@/hooks/use-auth";
import { SignedIn } from "./_components/signed-in";
import { LoginForm } from "./_components/login-form";

export default function LoginPage() {
  const backgroundRef = useRef<HTMLElement>(null);
  const { checking, user, unavailable } = useAuth();

  return (
    <main
      ref={backgroundRef}
      className="relative isolate grid min-h-svh place-items-center bg-muted/40 dark:bg-[#0F0F12] px-3 py-24"
    >
      <title>{user ? "Signed in | SahaYatra" : "Sign in | SahaYatra"}</title>
      <DotCurrent
        aria-hidden="true"
        className="pointer-events-none absolute! inset-0 -z-10"
        interactionRef={backgroundRef}
        // spacing={15}
        influence={200}
      />
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>

      <section className="w-full max-w-96 rounded-2xl border border-foreground/5 bg-card text-card-foreground shadow-xs">
        <div className="p-5">
          <BrandLogo />
        </div>
        {checking ? (
          <p role="status" className="px-5 pb-5 text-sm text-muted-foreground">
            Checking your session…
          </p>
        ) : user ? (
          <SignedIn />
        ) : (
          <>
            {unavailable && (
              <p role="alert" className="px-5 pb-4 text-sm text-destructive">
                Could not check your session. Reload to retry or sign in again.
              </p>
            )}
            <LoginForm />
          </>
        )}
      </section>
    </main>
  );
}
