import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import DepartmentsClient from "./DepartmentsClient";

export default async function DepartmentsPage() {
  const user = await getSessionUser();
  if (!user || user.role === "FLOOR_WORKER") redirect("/dashboard");

  const departments = await prisma.department.findMany({
    include: {
      employees: {
        include: { turnoverRisk: true },
      },
      kpis: {
        include: { kpi: true },
      },
    },
    orderBy: { name: "asc" },
  });

  const serialized = departments.map((d) => ({
    id: d.id,
    name: d.name,
    description: d.description,
    employeeCount: d.employees.length,
    activeCount: d.employees.filter((e) => e.status === "ACTIVE").length,
    onboardingCount: d.employees.filter((e) => e.status === "ONBOARDING").length,
    avgRiskScore: d.employees.length > 0
      ? Math.round(
          d.employees.reduce((s, e) => s + (e.turnoverRisk?.riskScore || 0), 0) / d.employees.length
        )
      : 0,
    kpis: d.kpis.map((dk) => ({
      id: dk.id,
      code: dk.kpi.code,
      name: dk.kpi.name,
      unit: dk.kpi.unit,
      category: dk.kpi.category,
      target: dk.kpi.target,
      currentValue: dk.currentValue,
      previousValue: dk.previousValue,
    })),
  }));

  return <DepartmentsClient departments={serialized} />;
}
