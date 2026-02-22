import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  // Aggregate stats
  const [
    totalEmployees,
    activeEmployees,
    onboardingCount,
    departments,
    trainingModules,
    completedEnrollments,
    inProgressEnrollments,
    turnoverRisks,
    deptKPIs,
    recentPerformance,
  ] = await Promise.all([
    prisma.employee.count(),
    prisma.employee.count({ where: { status: "ACTIVE" } }),
    prisma.employee.count({ where: { status: "ONBOARDING" } }),
    prisma.department.findMany({
      include: {
        _count: { select: { employees: true } },
        kpis: { include: { kpi: true } },
      },
    }),
    prisma.trainingModule.count(),
    prisma.trainingEnrollment.count({ where: { status: "COMPLETED" } }),
    prisma.trainingEnrollment.count({ where: { status: "IN_PROGRESS" } }),
    prisma.turnoverRisk.findMany({ include: { employee: { include: { department: true } } } }),
    prisma.departmentKPI.findMany({
      where: { kpi: { code: "RET-001" } },
      include: { department: true, kpi: true },
    }),
    prisma.performanceScore.findMany({
      where: { period: "2025-Q1" },
      include: { employee: true },
    }),
  ]);

  // Retention by department chart data
  const retentionData = deptKPIs.map((dk) => ({
    name: dk.department.name,
    rate: dk.currentValue,
    previous: dk.previousValue || 0,
  }));

  // Turnover risk distribution
  const riskDistribution = [
    { name: "Low", value: turnoverRisks.filter((t) => t.riskLevel === "LOW").length },
    { name: "Medium", value: turnoverRisks.filter((t) => t.riskLevel === "MEDIUM").length },
    { name: "High", value: turnoverRisks.filter((t) => t.riskLevel === "HIGH").length },
    { name: "Critical", value: turnoverRisks.filter((t) => t.riskLevel === "CRITICAL").length },
  ];

  // Training progress over time (simulated monthly data)
  const trainingTrend = [
    { month: "Sep", completed: 8, enrolled: 12 },
    { month: "Oct", completed: 11, enrolled: 15 },
    { month: "Nov", completed: 14, enrolled: 18 },
    { month: "Dec", completed: 16, enrolled: 20 },
    { month: "Jan", completed: 19, enrolled: 24 },
    { month: "Feb", completed: completedEnrollments, enrolled: completedEnrollments + inProgressEnrollments },
  ];

  // Top at-risk employees
  const topRisks = turnoverRisks
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 5)
    .map((t) => ({
      name: `${t.employee.firstName} ${t.employee.lastName}`,
      department: t.employee.department.name,
      riskScore: t.riskScore,
      riskLevel: t.riskLevel,
      action: t.recommendedAction || "",
    }));

  // Average performance score
  const avgPerformance =
    recentPerformance.length > 0
      ? Math.round(
          (recentPerformance.reduce((sum, p) => sum + p.score, 0) / recentPerformance.length) * 10
        ) / 10
      : 0;

  return (
    <DashboardClient
      role={user.role}
      stats={{
        totalEmployees,
        activeEmployees,
        onboardingCount,
        departmentCount: departments.length,
        trainingModules,
        completedEnrollments,
        inProgressEnrollments,
        avgPerformance,
        highRiskCount: turnoverRisks.filter((t) => t.riskLevel === "HIGH" || t.riskLevel === "CRITICAL").length,
      }}
      retentionData={retentionData}
      riskDistribution={riskDistribution}
      trainingTrend={trainingTrend}
      topRisks={topRisks}
    />
  );
}
