import { BusFront, CircleAlert, MapPinned, Users } from "lucide-react";
import type { DashboardProps } from "../dashboard-map";
import { DashboardCards, type Metric } from "./dashboard-cards";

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

export function SchoolDashboard({ name, role }: DashboardProps) {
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
