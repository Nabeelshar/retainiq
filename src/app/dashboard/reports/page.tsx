import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import ReportsClient from "./ReportsClient";

export default async function ReportsPage() {
  const user = await getSessionUser();
  if (!user || user.role === "FLOOR_WORKER") redirect("/dashboard");

  const [employees, departments, modules, risks] = await Promise.all([
    prisma.employee.count(),
    prisma.department.findMany({
      include: {
        _count: { select: { employees: true } },
        kpis: { include: { kpi: true } },
      },
    }),
    prisma.trainingModule.findMany({
      include: { _count: { select: { enrollments: true } } },
    }),
    prisma.turnoverRisk.findMany({ include: { employee: { include: { department: true } } } }),
  ]);

  const reportData = {
    totalEmployees: employees,
    departments: departments.map((d) => ({
      name: d.name,
      employees: d._count.employees,
      kpis: d.kpis.map((dk) => ({
        name: dk.kpi.name,
        current: dk.currentValue,
        target: dk.kpi.target,
        unit: dk.kpi.unit,
      })),
    })),
    trainingModules: modules.map((m) => ({
      code: m.code,
      title: m.title,
      category: m.category,
      enrollments: m._count.enrollments,
    })),
    riskSummary: {
      low: risks.filter((r) => r.riskLevel === "LOW").length,
      medium: risks.filter((r) => r.riskLevel === "MEDIUM").length,
      high: risks.filter((r) => r.riskLevel === "HIGH").length,
      critical: risks.filter((r) => r.riskLevel === "CRITICAL").length,
    },
    highRiskEmployees: risks
      .filter((r) => r.riskLevel === "HIGH" || r.riskLevel === "CRITICAL")
      .map((r) => ({
        name: `${r.employee.firstName} ${r.employee.lastName}`,
        department: r.employee.department.name,
        riskScore: r.riskScore,
        riskLevel: r.riskLevel,
        action: r.recommendedAction || "",
      })),
  };

  return <ReportsClient data={reportData} />;
}
