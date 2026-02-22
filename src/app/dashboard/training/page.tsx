import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/rbac";
import { redirect } from "next/navigation";
import TrainingClient from "./TrainingClient";

export default async function TrainingPage() {
  const user = await getSessionUser();
  if (!user || user.role === "FLOOR_WORKER") redirect("/dashboard");

  const modules = await prisma.trainingModule.findMany({
    include: {
      enrollments: {
        include: {
          employee: { include: { department: true } },
        },
      },
    },
    orderBy: { code: "asc" },
  });

  const serialized = modules.map((m) => ({
    id: m.id,
    code: m.code,
    title: m.title,
    description: m.description,
    category: m.category,
    difficulty: m.difficulty,
    durationHours: m.durationHours,
    isKaizen: m.isKaizen,
    isCrossTraining: m.isCrossTraining,
    skillTags: m.skillTags ? JSON.parse(m.skillTags) : [],
    prerequisites: m.prerequisites ? JSON.parse(m.prerequisites) : [],
    enrollments: m.enrollments.map((e) => ({
      id: e.id,
      employeeName: `${e.employee.firstName} ${e.employee.lastName}`,
      department: e.employee.department.name,
      status: e.status,
      progress: e.progress,
      score: e.score,
      enrolledAt: e.enrolledAt.toISOString(),
      completedAt: e.completedAt?.toISOString() || null,
    })),
    totalEnrolled: m.enrollments.length,
    totalCompleted: m.enrollments.filter((e) => e.status === "COMPLETED").length,
    avgScore:
      m.enrollments.filter((e) => e.score).length > 0
        ? Math.round(
            (m.enrollments.filter((e) => e.score).reduce((s, e) => s + (e.score || 0), 0) /
              m.enrollments.filter((e) => e.score).length) *
              10
          ) / 10
        : null,
  }));

  return <TrainingClient modules={serialized} />;
}
