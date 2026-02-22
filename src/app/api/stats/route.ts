import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [
    totalEmployees,
    activeEmployees,
    onboardingCount,
    departmentCount,
    trainingModules,
    completedEnrollments,
    inProgressEnrollments,
    risks,
  ] = await Promise.all([
    prisma.employee.count(),
    prisma.employee.count({ where: { status: "ACTIVE" } }),
    prisma.employee.count({ where: { status: "ONBOARDING" } }),
    prisma.department.count(),
    prisma.trainingModule.count(),
    prisma.trainingEnrollment.count({ where: { status: "COMPLETED" } }),
    prisma.trainingEnrollment.count({ where: { status: "IN_PROGRESS" } }),
    prisma.turnoverRisk.findMany({
      include: { employee: { include: { department: true } } },
    }),
  ]);

  const highRiskCount = risks.filter(
    (r) => r.riskLevel === "HIGH" || r.riskLevel === "CRITICAL"
  ).length;

  return NextResponse.json({
    totalEmployees,
    activeEmployees,
    onboardingCount,
    departmentCount,
    trainingModules,
    completedEnrollments,
    inProgressEnrollments,
    highRiskCount,
    riskDistribution: {
      low: risks.filter((r) => r.riskLevel === "LOW").length,
      medium: risks.filter((r) => r.riskLevel === "MEDIUM").length,
      high: risks.filter((r) => r.riskLevel === "HIGH").length,
      critical: risks.filter((r) => r.riskLevel === "CRITICAL").length,
    },
  });
}
