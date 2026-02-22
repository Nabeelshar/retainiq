"use client";

import { useState } from "react";
import { TurnoverRiskPieChart } from "@/components/Charts";

interface TurnoverEmployee {
  id: string;
  employeeName: string;
  employeeCode: string;
  department: string;
  position: string;
  riskScore: number;
  riskLevel: string;
  factors: string[];
  recommendedAction: string | null;
  tenure: number;
  avgPerformance: number | null;
  performanceTrend: number;
  trainingsCompleted: number;
  lastCalculated: string;
}

interface Summary {
  total: number;
  low: number;
  medium: number;
  high: number;
  critical: number;
  avgRisk: number;
}

function RiskMeter({ score }: { score: number }) {
  const color = score > 60 ? "#ef4444" : score > 40 ? "#f59e0b" : score > 20 ? "#3b82f6" : "#10b981";
  return (
    <div className="relative w-full h-3 bg-[#0f172a] rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${score}%`, background: color }}
      />
    </div>
  );
}

function RiskBadgeLarge({ level }: { level: string }) {
  const config: Record<string, { bg: string; text: string; label: string }> = {
    LOW: { bg: "bg-emerald-900/50 border-emerald-700", text: "text-emerald-300", label: "Low Risk" },
    MEDIUM: { bg: "bg-amber-900/50 border-amber-700", text: "text-amber-300", label: "Medium Risk" },
    HIGH: { bg: "bg-red-900/50 border-red-700", text: "text-red-300", label: "High Risk" },
    CRITICAL: { bg: "bg-red-950/70 border-red-600", text: "text-red-200", label: "Critical Risk" },
  };
  const c = config[level] || config.LOW;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-semibold ${c.bg} ${c.text}`}>
      <span className={`w-2 h-2 rounded-full ${level === "CRITICAL" ? "animate-pulse bg-red-400" : level === "HIGH" ? "bg-red-400" : level === "MEDIUM" ? "bg-amber-400" : "bg-emerald-400"}`} />
      {c.label}
    </span>
  );
}

export default function TurnoverClient({ employees, summary }: { employees: TurnoverEmployee[]; summary: Summary }) {
  const [riskFilter, setRiskFilter] = useState("all");
  const [deptFilter, setDeptFilter] = useState("all");
  const [selectedEmployee, setSelectedEmployee] = useState<TurnoverEmployee | null>(null);

  const depts = [...new Set(employees.map((e) => e.department))];
  const filtered = employees.filter((e) => {
    return (riskFilter === "all" || e.riskLevel === riskFilter) && (deptFilter === "all" || e.department === deptFilter);
  });

  const pieData = [
    { name: "Low", value: summary.low },
    { name: "Medium", value: summary.medium },
    { name: "High", value: summary.high },
    { name: "Critical", value: summary.critical },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Turnover Prediction Engine</h1>
        <p className="text-slate-400 mt-1">
          AI-powered risk assessment based on tenure, performance, training engagement, and satisfaction metrics
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="card text-center">
          <p className="text-3xl font-bold text-white">{summary.total}</p>
          <p className="text-xs text-slate-500">Total Assessed</p>
        </div>
        <div className="card text-center border-emerald-800/50">
          <p className="text-3xl font-bold text-emerald-400">{summary.low}</p>
          <p className="text-xs text-emerald-500">Low Risk</p>
        </div>
        <div className="card text-center border-amber-800/50">
          <p className="text-3xl font-bold text-amber-400">{summary.medium}</p>
          <p className="text-xs text-amber-500">Medium Risk</p>
        </div>
        <div className="card text-center border-red-800/50">
          <p className="text-3xl font-bold text-red-400">{summary.high}</p>
          <p className="text-xs text-red-500">High Risk</p>
        </div>
        <div className="card text-center border-red-700/50">
          <p className="text-3xl font-bold text-red-300">{summary.critical}</p>
          <p className="text-xs text-red-400">Critical</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribution Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">Risk Distribution</h3>
          <TurnoverRiskPieChart data={pieData} />
          <div className="text-center mt-4">
            <p className="text-slate-400 text-sm">Average Risk Score</p>
            <p className={`text-4xl font-bold ${summary.avgRisk > 40 ? "text-amber-400" : "text-emerald-400"}`}>
              {summary.avgRisk}%
            </p>
          </div>
        </div>

        {/* Employee Risk List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap gap-3">
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Risk Levels</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Departments</option>
              {depts.map((d) => (<option key={d} value={d}>{d}</option>))}
            </select>
          </div>

          <div className="space-y-2">
            {filtered.map((emp) => (
              <div
                key={emp.id}
                className="card p-4 cursor-pointer hover:border-blue-600 transition-colors"
                onClick={() => setSelectedEmployee(emp)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-semibold text-sm">
                      {emp.employeeName.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-white font-medium">{emp.employeeName}</p>
                      <p className="text-xs text-slate-500">{emp.position} · {emp.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xl font-bold text-white">{emp.riskScore}%</p>
                    </div>
                    <RiskBadgeLarge level={emp.riskLevel} />
                  </div>
                </div>
                <RiskMeter score={emp.riskScore} />
                <div className="flex flex-wrap gap-1 mt-2">
                  {emp.factors.map((f, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-400">{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedEmployee(null)}>
          <div className="w-full max-w-2xl bg-[#1e293b] rounded-2xl max-h-[90vh] overflow-y-auto p-6 space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500">{selectedEmployee.employeeCode}</p>
                <h2 className="text-xl font-bold text-white">{selectedEmployee.employeeName}</h2>
                <p className="text-slate-400">{selectedEmployee.position} · {selectedEmployee.department}</p>
              </div>
              <button onClick={() => setSelectedEmployee(null)} className="text-slate-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Risk Score */}
            <div className="card bg-[#0f172a] text-center py-8">
              <p className="text-6xl font-bold text-white">{selectedEmployee.riskScore}%</p>
              <RiskBadgeLarge level={selectedEmployee.riskLevel} />
              <RiskMeter score={selectedEmployee.riskScore} />
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg bg-[#0f172a]">
                <p className="text-2xl font-bold text-white">{selectedEmployee.tenure}yr</p>
                <p className="text-xs text-slate-500">Tenure</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#0f172a]">
                <p className="text-2xl font-bold text-white">{selectedEmployee.avgPerformance ?? "N/A"}</p>
                <p className="text-xs text-slate-500">Avg Performance</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#0f172a]">
                <p className={`text-2xl font-bold ${selectedEmployee.performanceTrend >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {selectedEmployee.performanceTrend >= 0 ? "+" : ""}{selectedEmployee.performanceTrend}
                </p>
                <p className="text-xs text-slate-500">Perf Trend</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#0f172a]">
                <p className="text-2xl font-bold text-blue-400">{selectedEmployee.trainingsCompleted}</p>
                <p className="text-xs text-slate-500">Trainings Done</p>
              </div>
            </div>

            {/* Contributing Factors */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">Contributing Factors</h3>
              <div className="flex flex-wrap gap-2">
                {selectedEmployee.factors.map((f, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-red-900/30 text-red-300 border border-red-800 text-sm">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Recommended Action */}
            {selectedEmployee.recommendedAction && (
              <div className="card bg-blue-950/30 border-blue-800">
                <h3 className="text-sm font-semibold text-blue-300 mb-2">📋 Recommended Action</h3>
                <p className="text-blue-200">{selectedEmployee.recommendedAction}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
