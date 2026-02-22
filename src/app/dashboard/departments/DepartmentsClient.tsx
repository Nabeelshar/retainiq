"use client";

import { useState } from "react";
import { DepartmentRadarChart, KPIBarChart } from "@/components/Charts";

interface KPIData {
  id: string;
  code: string;
  name: string;
  unit: string;
  category: string;
  target: number;
  currentValue: number;
  previousValue: number | null;
}

interface DeptData {
  id: string;
  name: string;
  description: string | null;
  employeeCount: number;
  activeCount: number;
  onboardingCount: number;
  avgRiskScore: number;
  kpis: KPIData[];
}

export default function DepartmentsClient({ departments }: { departments: DeptData[] }) {
  const [selectedDept, setSelectedDept] = useState<DeptData | null>(null);

  const riskColor = (score: number) =>
    score > 50 ? "text-red-400" : score > 30 ? "text-amber-400" : "text-emerald-400";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Departments & KPIs</h1>
        <p className="text-slate-400 mt-1">
          Department overview with Key Performance Indicators — Kaizen-aligned metrics
        </p>
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="card cursor-pointer hover:border-blue-600 transition-colors"
            onClick={() => setSelectedDept(dept)}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{dept.name}</h3>
                <p className="text-sm text-slate-400 mt-1">{dept.description}</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${riskColor(dept.avgRiskScore)}`}>{dept.avgRiskScore}%</p>
                <p className="text-xs text-slate-500">Avg Risk</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 rounded-lg bg-[#0f172a]">
                <p className="text-xl font-bold text-white">{dept.employeeCount}</p>
                <p className="text-xs text-slate-500">Total</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-[#0f172a]">
                <p className="text-xl font-bold text-emerald-400">{dept.activeCount}</p>
                <p className="text-xs text-slate-500">Active</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-[#0f172a]">
                <p className="text-xl font-bold text-amber-400">{dept.onboardingCount}</p>
                <p className="text-xs text-slate-500">Onboarding</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {dept.kpis.slice(0, 3).map((kpi) => {
                const onTarget = kpi.category === "QUALITY" || kpi.category === "SAFETY"
                  ? kpi.currentValue <= kpi.target
                  : kpi.currentValue >= kpi.target;
                return (
                  <span
                    key={kpi.id}
                    className={`text-xs px-2 py-1 rounded ${onTarget ? "bg-emerald-900/30 text-emerald-400" : "bg-red-900/30 text-red-400"}`}
                  >
                    {kpi.name}: {kpi.currentValue}{kpi.unit}
                  </span>
                );
              })}
              {dept.kpis.length > 3 && (
                <span className="text-xs px-2 py-1 rounded bg-slate-700 text-slate-400">
                  +{dept.kpis.length - 3} more
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Department Detail Modal */}
      {selectedDept && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedDept(null)}>
          <div className="w-full max-w-4xl bg-[#1e293b] rounded-2xl max-h-[90vh] overflow-y-auto p-6 space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedDept.name}</h2>
                <p className="text-slate-400 mt-1">{selectedDept.description}</p>
              </div>
              <button onClick={() => setSelectedDept(null)} className="text-slate-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Radar Chart */}
              <div className="card bg-[#0f172a]">
                <h3 className="text-sm font-semibold text-white mb-3">KPI Performance vs Target</h3>
                <DepartmentRadarChart
                  data={selectedDept.kpis.map((k) => ({
                    metric: k.name.length > 15 ? k.name.slice(0, 15) + "…" : k.name,
                    value: k.currentValue,
                    target: k.target,
                  }))}
                />
              </div>

              {/* Bar Chart */}
              <div className="card bg-[#0f172a]">
                <h3 className="text-sm font-semibold text-white mb-3">KPI Current vs Target</h3>
                <KPIBarChart
                  data={selectedDept.kpis.map((k) => ({
                    name: k.name.length > 12 ? k.name.slice(0, 12) + "…" : k.name,
                    current: k.currentValue,
                    target: k.target,
                  }))}
                />
              </div>
            </div>

            {/* KPI Table */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">All KPIs</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>KPI Name</th>
                    <th>Category</th>
                    <th>Current</th>
                    <th>Target</th>
                    <th>Previous</th>
                    <th>Status</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedDept.kpis.map((kpi) => {
                    const isLowerBetter = kpi.category === "QUALITY" || kpi.category === "SAFETY";
                    const onTarget = isLowerBetter ? kpi.currentValue <= kpi.target : kpi.currentValue >= kpi.target;
                    const improved = kpi.previousValue != null
                      ? isLowerBetter
                        ? kpi.currentValue < kpi.previousValue
                        : kpi.currentValue > kpi.previousValue
                      : true;

                    return (
                      <tr key={kpi.id}>
                        <td className="font-mono text-xs text-slate-400">{kpi.code}</td>
                        <td className="text-white font-medium">{kpi.name}</td>
                        <td>
                          <span className="badge bg-slate-700 text-slate-300">{kpi.category}</span>
                        </td>
                        <td className="text-white font-bold">{kpi.currentValue}{kpi.unit}</td>
                        <td className="text-slate-400">{kpi.target}{kpi.unit}</td>
                        <td className="text-slate-500">{kpi.previousValue ?? "-"}{kpi.previousValue != null ? kpi.unit : ""}</td>
                        <td>
                          <span className={`badge ${onTarget ? "bg-emerald-900/50 text-emerald-300" : "bg-red-900/50 text-red-300"}`}>
                            {onTarget ? "ON TARGET" : "BELOW"}
                          </span>
                        </td>
                        <td>
                          <span className={improved ? "text-emerald-400" : "text-red-400"}>
                            {improved ? "↑" : "↓"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
