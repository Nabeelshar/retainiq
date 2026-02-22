import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const modules = await prisma.trainingModule.findMany({
    include: {
      _count: { select: { enrollments: true } },
      enrollments: {
        where: { status: "COMPLETED" },
        select: { score: true },
      },
    },
    orderBy: { code: "asc" },
  });

  const data = modules.map((m) => {
    const scores = m.enrollments.filter((e) => e.score != null).map((e) => e.score!);
    return {
      id: m.id,
      code: m.code,
      title: m.title,
      description: m.description,
      category: m.category,
      difficulty: m.difficulty,
      durationHours: m.durationHours,
      isKaizen: m.isKaizen,
      isCrossTraining: m.isCrossTraining,
      totalEnrolled: m._count.enrollments,
      avgScore: scores.length > 0 ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null,
    };
  });

  return NextResponse.json(data);
}
