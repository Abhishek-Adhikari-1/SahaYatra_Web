"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { LoginForm } from "./_components/login-form";

export default function LoginPage() {
  return (
    <main className="relative grid min-h-svh place-items-center bg-muted/40 dark:bg-[#0F0F12] px-3 py-24">
      <title>Sign in | SahaYatra</title>
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>

      <section className="w-full max-w-96 rounded-2xl border border-foreground/5 bg-card text-card-foreground shadow-sm">
        <header className="p-5">
          <div className="mb-5">
            <BrandLogo />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>

          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            Use the email and password you used to sign up.
          </p>

        </header>
        <LoginForm />
      </section>
    </main>
  );
}
