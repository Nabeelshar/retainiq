"use client";

import { RetentionByDeptChart, TurnoverRiskPieChart, TrainingProgressChart } from "@/components/Charts";

interface DashboardProps {
  role: string;
  stats: {
    totalEmployees: number;
    activeEmployees: number;
    onboardingCount: number;
    departmentCount: number;
    trainingModules: number;
    completedEnrollments: number;
    inProgressEnrollments: number;
    avgPerformance: number;
    highRiskCount: number;
  };
  retentionData: { name: string; rate: number; previous: number }[];
  riskDistribution: { name: string; value: number }[];
  trainingTrend: { month: string; completed: number; enrolled: number }[];
  topRisks: { name: string; department: string; riskScore: number; riskLevel: string; action: string }[];
}

function StatCard({ label, value, subtext, color }: { label: string; value: string | number; subtext?: string; color: string }) {
  const colorMap: Record<string, string> = {
    blue: "from-blue-600 to-blue-800",
    green: "from-emerald-600 to-emerald-800",
    amber: "from-amber-600 to-amber-800",
    red: "from-red-600 to-red-800",
    purple: "from-purple-600 to-purple-800",
    cyan: "from-cyan-600 to-cyan-800",
  };

  return (
    <div className={`rounded-xl bg-gradient-to-br ${colorMap[color]} p-5 relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-6 -mt-6" />
      <p className="text-sm font-medium text-white/70">{label}</p>
      <p className="text-3xl font-bold text-white mt-1">{value}</p>
      {subtext && <p className="text-xs text-white/60 mt-1">{subtext}</p>}
    </div>
  );
}

function RiskBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    LOW: "risk-low",
    MEDIUM: "risk-medium",
    HIGH: "risk-high",
    CRITICAL: "risk-critical",
  };
  return (
    <span className={`badge ${styles[level] || ""}`}>{level}</span>
  );
}

export default function DashboardClient({ role, stats, retentionData, riskDistribution, trainingTrend, topRisks }: DashboardProps) {
  const isFloorWorker = role === "FLOOR_WORKER";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          {isFloorWorker ? "My Dashboard" : "Workforce Intelligence Dashboard"}
        </h1>
        <p className="text-slate-400 mt-1">
          {isFloorWorker
            ? "Your performance overview and training status"
            : "Real-time employee retention, training, and turnover analytics"}
        </p>
      </div>

      {/* Kaizen Banner */}
      {!isFloorWorker && (
        <div className="rounded-xl border border-blue-800 bg-blue-950/30 p-4 flex items-start gap-3">
          <span className="text-2xl">🔄</span>
          <div>
            <p className="text-sm font-semibold text-blue-300">Kaizen Philosophy Active</p>
            <p className="text-xs text-blue-400/70 mt-0.5">
              Continuous improvement tracking enabled — 5S compliance, Gemba walk schedules, and PDCA cycle metrics are integrated across all departments.
            </p>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Employees" value={stats.totalEmployees} subtext={`${stats.activeEmployees} active`} color="blue" />
        <StatCard label="Onboarding" value={stats.onboardingCount} subtext="In progress" color="amber" />
        <StatCard label="Training Completions" value={stats.completedEnrollments} subtext={`${stats.inProgressEnrollments} in progress`} color="green" />
        <StatCard
          label="High Risk Employees"
          value={stats.highRiskCount}
          subtext="Require attention"
          color={stats.highRiskCount > 3 ? "red" : "purple"}
        />
      </div>

      {!isFloorWorker && (
        <>
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Retention Rate by Department</h3>
              <RetentionByDeptChart data={retentionData} />
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Turnover Risk Distribution</h3>
              <TurnoverRiskPieChart data={riskDistribution} />
            </div>
          </div>

          {/* Training Trend + Top Risks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Training Progress Trend</h3>
              <TrainingProgressChart data={trainingTrend} />
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Top At-Risk Employees</h3>
              <div className="space-y-3">
                {topRisks.map((risk, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#0f172a]">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{risk.name}</p>
                      <p className="text-xs text-slate-500">{risk.department}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">{risk.riskScore}%</p>
                      </div>
                      <RiskBadge level={risk.riskLevel} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Departments" value={stats.departmentCount} color="cyan" />
            <StatCard label="Training Modules" value={stats.trainingModules} color="purple" />
            <StatCard label="Avg Performance" value={`${stats.avgPerformance}/5`} color="green" />
            <StatCard
              label="Retention Health"
              value={stats.highRiskCount <= 2 ? "Good" : stats.highRiskCount <= 4 ? "Fair" : "At Risk"}
              color={stats.highRiskCount <= 2 ? "green" : stats.highRiskCount <= 4 ? "amber" : "red"}
            />
          </div>
        </>
      )}
    </div>
  );
}
