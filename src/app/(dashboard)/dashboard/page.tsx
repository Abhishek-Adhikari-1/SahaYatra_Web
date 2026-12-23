"use client";

import { useAuth } from "@/hooks/use-auth";
import { dashboardByRole } from "./dashboard-map";

export default function DashboardPage() {
  const { user } = useAuth();
  if (!user) return null;

  const Dashboard = dashboardByRole[user.role];
  return <Dashboard name={user.name} role={user.role} />;
}
