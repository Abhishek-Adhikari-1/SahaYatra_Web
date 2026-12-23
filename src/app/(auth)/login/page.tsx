"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { LoginForm } from "./_components/login-form";

export default function LoginPage() {
  return (
    <main className="relative grid min-h-svh place-items-center bg-muted/40 px-3 py-24">
      <title>Sign in | SahaYatra</title>
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>
      <section className="w-full max-w-106 rounded-2xl border bg-card py-9 text-card-foreground shadow-sm sm:py-10">
        <header className="mb-8 px-8 sm:px-10">
          <div className="mb-8">
            <BrandLogo />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Sign in</h1>
          <p className="mt-2 text-sm leading-5 text-muted-foreground">
            Use the email and password you used to sign up.
          </p>
        </header>
        <LoginForm />
      </section>
    </main>
  );
}
