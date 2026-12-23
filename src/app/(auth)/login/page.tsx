"use client";

import { useRef } from "react";
import DotCurrent from "@/components/smoothui/dot-current";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { LoginForm } from "./_components/login-form";

export default function LoginPage() {
  const backgroundRef = useRef<HTMLElement>(null);

  return (
    <main
      ref={backgroundRef}
      className="relative isolate grid min-h-svh place-items-center bg-muted/40 dark:bg-[#0F0F12] px-3 py-24"
    >
      <title>Sign in | SahaYatra</title>
      <DotCurrent
        aria-hidden="true"
        className="pointer-events-none absolute! inset-0 -z-10"
        interactionRef={backgroundRef}
        influence={200}
      />
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>

      <section className="w-full max-w-96 rounded-2xl border border-foreground/5 bg-card text-card-foreground shadow-xs">
        <div className="p-5">
          <BrandLogo />
        </div>
        <LoginForm />
      </section>
    </main>
  );
}
