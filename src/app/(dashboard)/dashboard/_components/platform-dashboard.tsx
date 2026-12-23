import { Activity, CircleAlert, School, Users } from "lucide-react";
import type { DashboardProps } from "../dashboard-map";
import { DashboardCards, type Metric } from "./dashboard-cards";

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

export function PlatformDashboard({ name }: DashboardProps) {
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
