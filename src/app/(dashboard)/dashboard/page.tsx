"use client";

import { redirect } from "next/navigation";
import {
  Activity,
  BusFront,
  CircleAlert,
  MapPinned,
  School,
  Users,
} from "lucide-react";
import { SignOutButton } from "./_components/sign-out-button";
import { useAuth } from "@/hooks/use-auth";

type Metric = {
  label: string;
  value: string;
  note: string;
  icon: typeof School;
};

function DashboardCards({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, note, icon: Icon }) => (
        <article
          key={label}
          className="rounded-xl border bg-card p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{label}</p>
            <Icon className="size-4 text-muted-foreground" aria-hidden />
          </div>
          <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        </article>
      ))}
    </div>
  );
}

function SchoolDashboard({ name, role }: { name: string; role: string }) {
  const metrics: Metric[] = [
    { label: "Active buses", value: "—", note: "Fleet status", icon: BusFront },
    { label: "Students", value: "—", note: "Enrolled students", icon: Users },
    {
      label: "Trips today",
      value: "—",
      note: "Scheduled routes",
      icon: MapPinned,
    },
    {
      label: "Needs attention",
      value: "—",
      note: "Open alerts",
      icon: CircleAlert,
    },
  ];
  return (
    <>
      <header className="mb-7">
        <p className="text-sm text-muted-foreground">
          School workspace · {role.replaceAll("_", " ")}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Good to see you, {name}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Your school’s transport overview.
        </p>
      </header>
      <DashboardCards metrics={metrics} />
      <section className="mt-6 rounded-xl border bg-card p-6">
        <h2 className="font-semibold">Fleet activity</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          School transport data will appear here as it is connected.
        </p>
      </section>
    </>
  );
}

function PlatformDashboard({ name }: { name: string }) {
  const metrics: Metric[] = [
    { label: "Schools", value: "—", note: "Registered schools", icon: School },
    {
      label: "Active accounts",
      value: "—",
      note: "Across the platform",
      icon: Users,
    },
    {
      label: "System status",
      value: "—",
      note: "Service health",
      icon: Activity,
    },
    {
      label: "Open reviews",
      value: "—",
      note: "Items to review",
      icon: CircleAlert,
    },
  ];
  return (
    <>
      <header className="mb-7">
        <p className="text-sm text-muted-foreground">
          Platform workspace · Platform administrator
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Platform overview
        </h1>
        <p className="mt-2 text-muted-foreground">
          Welcome, {name}. Here’s the SahaYatra platform at a glance.
        </p>
      </header>
      <DashboardCards metrics={metrics} />
      <section className="mt-6 rounded-xl border bg-card p-6">
        <h2 className="font-semibold">Platform activity</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Platform metrics will appear here as they are connected.
        </p>
      </section>
    </>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  if (!user) redirect("/login");

  return (
    <main className="min-h-svh bg-muted/40 px-5 py-8 text-foreground dark:bg-[#0F0F12] md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex justify-end">
          <SignOutButton />
        </div>
        {user.role === "platform_admin" ? (
          <PlatformDashboard name={user.name} />
        ) : (
          <SchoolDashboard name={user.name} role={user.role} />
        )}
      </div>
    </main>
  );
}
