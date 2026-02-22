"use client";

import { useState } from "react";

interface Employee {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  status: string;
  hireDate: string;
  department: string;
  riskLevel: string | null;
  riskScore: number | null;
  onboardingStatus: string | null;
  onboardingProgress: number | null;
  trainingsCompleted: number;
  trainingsInProgress: number;
  avgPerformance: number | null;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ACTIVE: "bg-emerald-900/50 text-emerald-300",
    ONBOARDING: "bg-amber-900/50 text-amber-300",
    ON_LEAVE: "bg-blue-900/50 text-blue-300",
    TERMINATED: "bg-red-900/50 text-red-300",
  };
  return <span className={`badge ${styles[status] || "bg-slate-700 text-slate-300"}`}>{status.replace("_", " ")}</span>;
}

function RiskBadge({ level }: { level: string | null }) {
  if (!level) return <span className="text-slate-600 text-xs">N/A</span>;
  const styles: Record<string, string> = {
    LOW: "risk-low",
    MEDIUM: "risk-medium",
    HIGH: "risk-high",
    CRITICAL: "risk-critical",
  };
  return <span className={`badge ${styles[level]}`}>{level}</span>;
}

export default function EmployeesClient({
  employees,
  departments,
}: {
  employees: Employee[];
  departments: { id: string; name: string }[];
}) {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const filtered = employees.filter((e) => {
    const matchSearch =
      `${e.firstName} ${e.lastName} ${e.employeeCode} ${e.email} ${e.position}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchDept = deptFilter === "all" || e.department === deptFilter;
    const matchStatus = statusFilter === "all" || e.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Employee Management</h1>
          <p className="text-slate-400 mt-1">{employees.length} employees across {departments.length} departments</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
        />
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="ONBOARDING">Onboarding</option>
          <option value="ON_LEAVE">On Leave</option>
          <option value="TERMINATED">Terminated</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Risk Level</th>
                <th>Training</th>
                <th>Performance</th>
                <th>Hire Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp) => (
                <tr
                  key={emp.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedEmployee(emp)}
                >
                  <td>
                    <div>
                      <p className="font-medium text-white">{emp.firstName} {emp.lastName}</p>
                      <p className="text-xs text-slate-500">{emp.employeeCode}</p>
                    </div>
                  </td>
                  <td className="text-slate-300">{emp.department}</td>
                  <td className="text-slate-300">{emp.position}</td>
                  <td><StatusBadge status={emp.status} /></td>
                  <td><RiskBadge level={emp.riskLevel} /></td>
                  <td>
                    <div className="text-xs">
                      <span className="text-emerald-400">{emp.trainingsCompleted} done</span>
                      {emp.trainingsInProgress > 0 && (
                        <span className="text-amber-400 ml-1">· {emp.trainingsInProgress} active</span>
                      )}
                    </div>
                  </td>
                  <td>
                    {emp.avgPerformance ? (
                      <span className={`font-semibold ${emp.avgPerformance >= 4 ? "text-emerald-400" : emp.avgPerformance >= 3 ? "text-amber-400" : "text-red-400"}`}>
                        {emp.avgPerformance}/5
                      </span>
                    ) : (
                      <span className="text-slate-600">-</span>
                    )}
                  </td>
                  <td className="text-slate-400 text-sm">
                    {new Date(emp.hireDate).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee Detail Panel */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end" onClick={() => setSelectedEmployee(null)}>
          <div className="w-full max-w-lg bg-[#1e293b] h-full overflow-y-auto p-6 space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {selectedEmployee.firstName} {selectedEmployee.lastName}
              </h2>
              <button onClick={() => setSelectedEmployee(null)} className="text-slate-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase">Employee Code</p>
                  <p className="text-white font-medium">{selectedEmployee.employeeCode}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Status</p>
                  <StatusBadge status={selectedEmployee.status} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Department</p>
                  <p className="text-white">{selectedEmployee.department}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Position</p>
                  <p className="text-white">{selectedEmployee.position}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Email</p>
                  <p className="text-white text-sm">{selectedEmployee.email}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Hire Date</p>
                  <p className="text-white">
                    {new Date(selectedEmployee.hireDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="card bg-[#0f172a]">
                <h3 className="text-sm font-semibold text-white mb-3">Turnover Risk Assessment</h3>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold text-white">{selectedEmployee.riskScore ?? "N/A"}%</div>
                  <RiskBadge level={selectedEmployee.riskLevel} />
                </div>
                {selectedEmployee.riskScore && (
                  <div className="progress-bar mt-3">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${selectedEmployee.riskScore}%`,
                        background:
                          selectedEmployee.riskScore > 60
                            ? "#ef4444"
                            : selectedEmployee.riskScore > 35
                            ? "#f59e0b"
                            : "#10b981",
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Onboarding Progress */}
              {selectedEmployee.onboardingStatus && (
                <div className="card bg-[#0f172a]">
                  <h3 className="text-sm font-semibold text-white mb-3">Onboarding Progress</h3>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-2xl font-bold text-white">{selectedEmployee.onboardingProgress}%</span>
                    <span className="badge bg-amber-900/50 text-amber-300">{selectedEmployee.onboardingStatus}</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill bg-amber-500"
                      style={{ width: `${selectedEmployee.onboardingProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Training Summary */}
              <div className="card bg-[#0f172a]">
                <h3 className="text-sm font-semibold text-white mb-3">Training Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-emerald-900/20 border border-emerald-800">
                    <p className="text-2xl font-bold text-emerald-400">{selectedEmployee.trainingsCompleted}</p>
                    <p className="text-xs text-emerald-500">Completed</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-amber-900/20 border border-amber-800">
                    <p className="text-2xl font-bold text-amber-400">{selectedEmployee.trainingsInProgress}</p>
                    <p className="text-xs text-amber-500">In Progress</p>
                  </div>
                </div>
              </div>

              {/* Performance */}
              {selectedEmployee.avgPerformance && (
                <div className="card bg-[#0f172a]">
                  <h3 className="text-sm font-semibold text-white mb-3">Performance Score</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-white">{selectedEmployee.avgPerformance}</span>
                    <span className="text-slate-400">/5.0 avg</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
