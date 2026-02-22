import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import EmployeesClient from "./EmployeesClient";

export default async function EmployeesPage() {
  const user = await getSessionUser();
  if (!user || user.role === "FLOOR_WORKER") redirect("/dashboard");

  const employees = await prisma.employee.findMany({
    include: {
      department: true,
      turnoverRisk: true,
      onboarding: { include: { steps: true } },
      trainingEnrollments: { include: { module: true } },
      performanceScores: { orderBy: { period: "desc" }, take: 5 },
    },
    orderBy: { lastName: "asc" },
  });

  const serialized = employees.map((e) => ({
    id: e.id,
    employeeCode: e.employeeCode,
    firstName: e.firstName,
    lastName: e.lastName,
    email: e.email,
    position: e.position,
    status: e.status,
    hireDate: e.hireDate.toISOString(),
    department: e.department.name,
    riskLevel: e.turnoverRisk?.riskLevel || null,
    riskScore: e.turnoverRisk?.riskScore || null,
    onboardingStatus: e.onboarding?.status || null,
    onboardingProgress: e.onboarding
      ? Math.round(
          (e.onboarding.steps.filter((s) => s.isCompleted).length / e.onboarding.steps.length) * 100
        )
      : null,
    trainingsCompleted: e.trainingEnrollments.filter((t) => t.status === "COMPLETED").length,
    trainingsInProgress: e.trainingEnrollments.filter((t) => t.status === "IN_PROGRESS").length,
    avgPerformance:
      e.performanceScores.length > 0
        ? Math.round(
            (e.performanceScores.reduce((s, p) => s + p.score, 0) / e.performanceScores.length) * 10
          ) / 10
        : null,
  }));

  const departments = await prisma.department.findMany({ orderBy: { name: "asc" } });

  return (
    <EmployeesClient
      employees={serialized}
      departments={departments.map((d) => ({ id: d.id, name: d.name }))}
    />
  );
}
