import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import TurnoverClient from "./TurnoverClient";

export default async function TurnoverPage() {
  const user = await getSessionUser();
  if (!user || user.role === "FLOOR_WORKER") redirect("/dashboard");

  const risks = await prisma.turnoverRisk.findMany({
    include: {
      employee: {
        include: {
          department: true,
          trainingEnrollments: { include: { module: true } },
          performanceScores: { orderBy: { period: "desc" }, take: 5 },
        },
      },
    },
    orderBy: { riskScore: "desc" },
  });

  const data = risks.map((r) => {
    const tenure = Math.round(
      (Date.now() - new Date(r.employee.hireDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000) * 10
    ) / 10;

    const avgPerf = r.employee.performanceScores.length > 0
      ? Math.round(
          (r.employee.performanceScores.reduce((s, p) => s + p.score, 0) / r.employee.performanceScores.length) * 10
        ) / 10
      : null;

    const perfTrend = r.employee.performanceScores.length >= 2
      ? r.employee.performanceScores[0].score - r.employee.performanceScores[r.employee.performanceScores.length - 1].score
      : 0;

    return {
      id: r.id,
      employeeName: `${r.employee.firstName} ${r.employee.lastName}`,
      employeeCode: r.employee.employeeCode,
      department: r.employee.department.name,
      position: r.employee.position,
      riskScore: r.riskScore,
      riskLevel: r.riskLevel,
      factors: JSON.parse(r.factors) as string[],
      recommendedAction: r.recommendedAction,
      tenure,
      avgPerformance: avgPerf,
      performanceTrend: Math.round(perfTrend * 10) / 10,
      trainingsCompleted: r.employee.trainingEnrollments.filter((t) => t.status === "COMPLETED").length,
      lastCalculated: r.lastCalculated.toISOString(),
    };
  });

  // Summary stats
  const summary = {
    total: data.length,
    low: data.filter((d) => d.riskLevel === "LOW").length,
    medium: data.filter((d) => d.riskLevel === "MEDIUM").length,
    high: data.filter((d) => d.riskLevel === "HIGH").length,
    critical: data.filter((d) => d.riskLevel === "CRITICAL").length,
    avgRisk: Math.round(data.reduce((s, d) => s + d.riskScore, 0) / data.length),
  };

  return <TurnoverClient employees={data} summary={summary} />;
}
