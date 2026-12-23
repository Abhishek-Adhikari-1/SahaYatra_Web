"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";
import { SignOutButton } from "./_components/sign-out-button";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (!user) redirect("/login");

  return (
    <main className="min-h-svh bg-muted/40 px-5 py-8 text-foreground dark:bg-[#0F0F12] md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex justify-end">
          <SignOutButton />
        </div>
        {children}
      </div>
    </main>
  );
}
