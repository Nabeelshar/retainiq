import { getServerSession } from "next-auth";
import { authOptions } from "./auth";

export type AppRole = "ADMIN" | "HR" | "FLOOR_WORKER";

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: AppRole;
  employeeId: string | null;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  return session.user as SessionUser;
}

export function canAccess(userRole: AppRole, requiredRoles: AppRole[]): boolean {
  return requiredRoles.includes(userRole);
}

// Page-level access matrix
export const PAGE_ACCESS: Record<string, AppRole[]> = {
  "/dashboard": ["ADMIN", "HR", "FLOOR_WORKER"],
  "/dashboard/employees": ["ADMIN", "HR"],
  "/dashboard/training": ["ADMIN", "HR"],
  "/dashboard/departments": ["ADMIN", "HR"],
  "/dashboard/turnover": ["ADMIN", "HR"],
  "/dashboard/reports": ["ADMIN", "HR"],
  "/dashboard/kpis": ["ADMIN"],
  "/dashboard/my-training": ["FLOOR_WORKER", "HR", "ADMIN"],
};
