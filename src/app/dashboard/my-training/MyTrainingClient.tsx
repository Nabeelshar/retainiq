"use client";

import { PerformanceTrendChart } from "@/components/Charts";

interface Enrollment {
  id: string;
  moduleCode: string;
  moduleTitle: string;
  category: string;
  difficulty: string;
  isKaizen: boolean;
  status: string;
  progress: number;
  score: number | null;
  enrolledAt: string;
  completedAt: string | null;
}

interface OnboardingStep {
  id: string;
  title: string;
  description: string | null;
  category: string;
  isCompleted: boolean;
  completedAt: string | null;
  dueDate: string | null;
}

interface EmployeeData {
  name: string;
  code: string;
  position: string;
  department: string;
  hireDate: string;
  status: string;
  enrollments: Enrollment[];
  onboarding: { status: string; startDate: string; targetEndDate: string; steps: OnboardingStep[] } | null;
  performanceScores: { period: string; score: number; notes: string | null }[];
}

interface AvailableModule {
  code: string;
  title: string;
  category: string;
  difficulty: string;
  durationHours: number;
  isKaizen: boolean;
  isCrossTraining: boolean;
}

const categoryColors: Record<string, string> = {
  SAFETY: "bg-red-900/50 text-red-300",
  TECHNICAL: "bg-blue-900/50 text-blue-300",
  QUALITY_CONTROL: "bg-cyan-900/50 text-cyan-300",
  KAIZEN: "bg-purple-900/50 text-purple-300",
  LEADERSHIP: "bg-amber-900/50 text-amber-300",
  CROSS_TRAINING: "bg-emerald-900/50 text-emerald-300",
  COMPLIANCE: "bg-slate-700 text-slate-300",
  SOFT_SKILLS: "bg-pink-900/50 text-pink-300",
};

const categoryIcons: Record<string, string> = {
  administrative: "📋",
  safety: "🦺",
  orientation: "🏭",
  mentoring: "🤝",
  technical: "⚙️",
  kaizen: "🔄",
  quality: "✅",
  review: "📊",
};

export default function MyTrainingClient({
  employee,
  availableModules,
  userRole,
}: {
  employee: EmployeeData | null;
  availableModules: AvailableModule[];
  userRole: string;
}) {
  if (!employee) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">My Training</h1>
          <p className="text-slate-400 mt-1">
            {userRole !== "FLOOR_WORKER"
              ? "Your account is not linked to an employee profile. Below are available training modules."
              : "No employee profile found. Contact HR to link your account."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableModules.map((mod) => (
            <div key={mod.code} className="card">
              <div className="flex items-start justify-between mb-2">
                <p className="text-xs text-slate-500 font-mono">{mod.code}</p>
                <div className="flex gap-1">
                  {mod.isKaizen && <span title="Kaizen">🔄</span>}
                  {mod.isCrossTraining && <span title="Cross-Training">🔀</span>}
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white">{mod.title}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className={`badge ${categoryColors[mod.category] || "bg-slate-700 text-slate-300"}`}>
                  {mod.category.replace(/_/g, " ")}
                </span>
                <span className="text-xs text-slate-500">{mod.durationHours}h</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const completed = employee.enrollments.filter((e) => e.status === "COMPLETED");
  const inProgress = employee.enrollments.filter((e) => e.status === "IN_PROGRESS");
  const onboardingProgress = employee.onboarding
    ? Math.round(
        (employee.onboarding.steps.filter((s) => s.isCompleted).length / employee.onboarding.steps.length) * 100
      )
    : null;

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card flex items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white">
          {employee.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">{employee.name}</h1>
          <p className="text-slate-400">{employee.position} · {employee.department}</p>
          <p className="text-xs text-slate-500 mt-1">
            {employee.code} · Joined {new Date(employee.hireDate).toLocaleDateString("en-US", { year: "numeric", month: "long" })}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-2xl font-bold text-emerald-400">{completed.length}</p>
            <p className="text-xs text-slate-500">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-400">{inProgress.length}</p>
            <p className="text-xs text-slate-500">In Progress</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-amber-400">
              {completed.length > 0
                ? Math.round(completed.reduce((s, e) => s + (e.score || 0), 0) / completed.length)
                : "-"}
            </p>
            <p className="text-xs text-slate-500">Avg Score</p>
          </div>
        </div>
      </div>

      {/* Onboarding Section */}
      {employee.onboarding && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Onboarding Progress</h2>
              <p className="text-sm text-slate-400">
                Target completion: {new Date(employee.onboarding.targetEndDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-white">{onboardingProgress}%</span>
              <span className="badge bg-amber-900/50 text-amber-300 ml-2">{employee.onboarding.status.replace("_", " ")}</span>
            </div>
          </div>

          <div className="progress-bar mb-6 h-3">
            <div
              className="progress-bar-fill bg-gradient-to-r from-blue-500 to-emerald-500"
              style={{ width: `${onboardingProgress}%` }}
            />
          </div>

          <div className="space-y-2">
            {employee.onboarding.steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-3 p-3 rounded-lg ${step.isCompleted ? "bg-emerald-900/10 border border-emerald-800/30" : "bg-[#0f172a]"}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg ${step.isCompleted ? "bg-emerald-800" : "bg-slate-700"}`}>
                  {step.isCompleted ? "✓" : categoryIcons[step.category] || "○"}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${step.isCompleted ? "text-emerald-300" : "text-white"}`}>
                    {step.title}
                  </p>
                  {step.description && <p className="text-xs text-slate-500">{step.description}</p>}
                </div>
                <div className="text-right text-xs">
                  {step.isCompleted ? (
                    <span className="text-emerald-400">
                      Completed {step.completedAt ? new Date(step.completedAt).toLocaleDateString() : ""}
                    </span>
                  ) : step.dueDate ? (
                    <span className="text-slate-500">
                      Due {new Date(step.dueDate).toLocaleDateString()}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Trainings */}
      {inProgress.length > 0 && (
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Active Trainings</h2>
          <div className="space-y-3">
            {inProgress.map((e) => (
              <div key={e.id} className="p-4 rounded-lg bg-[#0f172a] border border-slate-700">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs text-slate-500 font-mono">{e.moduleCode}</p>
                    <h3 className="text-white font-medium">{e.moduleTitle}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {e.isKaizen && <span title="Kaizen Module">🔄</span>}
                    <span className={`badge ${categoryColors[e.category]}`}>
                      {e.category.replace(/_/g, " ")}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex-1">
                    <div className="progress-bar h-2.5">
                      <div className="progress-bar-fill bg-blue-500" style={{ width: `${e.progress}%` }} />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-white">{e.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance Trend */}
      {employee.performanceScores.length > 0 && (
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Performance Trend</h2>
          <PerformanceTrendChart
            data={employee.performanceScores.reverse().map((p) => ({ period: p.period, score: p.score }))}
          />
        </div>
      )}

      {/* Completed Trainings */}
      {completed.length > 0 && (
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Completed Trainings ({completed.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {completed.map((e) => (
              <div key={e.id} className="p-3 rounded-lg bg-[#0f172a] border border-emerald-800/30 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-300 font-bold text-sm">
                  {e.score ?? "✓"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{e.moduleTitle}</p>
                  <p className="text-xs text-slate-500">
                    {e.moduleCode} ·{" "}
                    {e.completedAt
                      ? new Date(e.completedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
                      : ""}
                  </p>
                </div>
                <span className={`badge ${categoryColors[e.category]}`}>
                  {e.category.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
