import type { ComponentType } from "react";
import type { AuthUser } from "@/schemas/auth/login.schema";
import { PlatformDashboard } from "./_components/platform-dashboard";
import { SchoolDashboard } from "./_components/school-dashboard";

export type DashboardProps = Pick<AuthUser, "name" | "role">;

export const dashboardByRole = {
  platform_admin: PlatformDashboard,
  super_admin: SchoolDashboard,
  admin: SchoolDashboard,
  viewer: SchoolDashboard,
} satisfies Record<AuthUser["role"], ComponentType<DashboardProps>>;
