"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (user) redirect("/dashboard");

  return children;
}
