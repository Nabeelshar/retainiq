import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import MyTrainingClient from "./MyTrainingClient";

export default async function MyTrainingPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  // If the user has a linked employee, show their training data
  // For admin/HR, show a summary of their own training or a generic view
  let employeeData = null;

  if (user.employeeId) {
    const employee = await prisma.employee.findUnique({
      where: { id: user.employeeId },
      include: {
        department: true,
        trainingEnrollments: {
          include: { module: true },
          orderBy: { enrolledAt: "desc" },
        },
        onboarding: { include: { steps: { orderBy: { order: "asc" } } } },
        performanceScores: { orderBy: { period: "desc" }, take: 5 },
        turnoverRisk: true,
      },
    });

    if (employee) {
      employeeData = {
        name: `${employee.firstName} ${employee.lastName}`,
        code: employee.employeeCode,
        position: employee.position,
        department: employee.department.name,
        hireDate: employee.hireDate.toISOString(),
        status: employee.status,
        enrollments: employee.trainingEnrollments.map((e) => ({
          id: e.id,
          moduleCode: e.module.code,
          moduleTitle: e.module.title,
          category: e.module.category,
          difficulty: e.module.difficulty,
          isKaizen: e.module.isKaizen,
          status: e.status,
          progress: e.progress,
          score: e.score,
          enrolledAt: e.enrolledAt.toISOString(),
          completedAt: e.completedAt?.toISOString() || null,
        })),
        onboarding: employee.onboarding
          ? {
              status: employee.onboarding.status,
              startDate: employee.onboarding.startDate.toISOString(),
              targetEndDate: employee.onboarding.targetEndDate.toISOString(),
              steps: employee.onboarding.steps.map((s) => ({
                id: s.id,
                title: s.title,
                description: s.description,
                category: s.category,
                isCompleted: s.isCompleted,
                completedAt: s.completedAt?.toISOString() || null,
                dueDate: s.dueDate?.toISOString() || null,
              })),
            }
          : null,
        performanceScores: employee.performanceScores.map((p) => ({
          period: p.period,
          score: p.score,
          notes: p.notes,
        })),
      };
    }
  }

  // For admin/HR without linked employee, show available modules
  const availableModules = await prisma.trainingModule.findMany({
    orderBy: { code: "asc" },
  });

  return (
    <MyTrainingClient
      employee={employeeData}
      availableModules={availableModules.map((m) => ({
        code: m.code,
        title: m.title,
        category: m.category,
        difficulty: m.difficulty,
        durationHours: m.durationHours,
        isKaizen: m.isKaizen,
        isCrossTraining: m.isCrossTraining,
      }))}
      userRole={user.role}
    />
  );
}
