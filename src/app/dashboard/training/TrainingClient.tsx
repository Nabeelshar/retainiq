"use client";

import { useState } from "react";

interface Enrollment {
  id: string;
  employeeName: string;
  department: string;
  status: string;
  progress: number;
  score: number | null;
  enrolledAt: string;
  completedAt: string | null;
}

interface TrainingModule {
  id: string;
  code: string;
  title: string;
  description: string | null;
  category: string;
  difficulty: string;
  durationHours: number;
  isKaizen: boolean;
  isCrossTraining: boolean;
  skillTags: string[];
  prerequisites: string[];
  enrollments: Enrollment[];
  totalEnrolled: number;
  totalCompleted: number;
  avgScore: number | null;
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

const difficultyColors: Record<string, string> = {
  BEGINNER: "text-emerald-400",
  INTERMEDIATE: "text-blue-400",
  ADVANCED: "text-amber-400",
  EXPERT: "text-red-400",
};

export default function TrainingClient({ modules }: { modules: TrainingModule[] }) {
  const [selectedModule, setSelectedModule] = useState<TrainingModule | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = modules.filter((m) => {
    const matchCategory = categoryFilter === "all" || m.category === categoryFilter;
    const matchSearch = `${m.code} ${m.title} ${m.description}`.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const categories = [...new Set(modules.map((m) => m.category))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Training Modules</h1>
        <p className="text-slate-400 mt-1">
          {modules.length} modules — Japanese-inspired continuous improvement (Kaizen) and cross-training programs
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search modules..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2 bg-[#1e293b] border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c.replace(/_/g, " ")}</option>
          ))}
        </select>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((mod) => (
          <div
            key={mod.id}
            className="card cursor-pointer hover:border-blue-600 transition-colors"
            onClick={() => setSelectedModule(mod)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-slate-500 font-mono">{mod.code}</p>
                <h3 className="text-base font-semibold text-white mt-1">{mod.title}</h3>
              </div>
              <div className="flex gap-1">
                {mod.isKaizen && <span className="text-lg" title="Kaizen Module">🔄</span>}
                {mod.isCrossTraining && <span className="text-lg" title="Cross-Training">🔀</span>}
              </div>
            </div>

            <p className="text-sm text-slate-400 line-clamp-2 mb-4">{mod.description}</p>

            <div className="flex items-center gap-2 mb-3">
              <span className={`badge ${categoryColors[mod.category] || "bg-slate-700 text-slate-300"}`}>
                {mod.category.replace(/_/g, " ")}
              </span>
              <span className={`text-xs font-semibold ${difficultyColors[mod.difficulty]}`}>
                {mod.difficulty}
              </span>
              <span className="text-xs text-slate-500">{mod.durationHours}h</span>
            </div>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-1 mb-4">
              {mod.skillTags.slice(0, 4).map((tag: string) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-400">
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-700">
              <div className="text-center">
                <p className="text-lg font-bold text-white">{mod.totalEnrolled}</p>
                <p className="text-xs text-slate-500">Enrolled</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-400">{mod.totalCompleted}</p>
                <p className="text-xs text-slate-500">Completed</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-400">{mod.avgScore ?? "-"}</p>
                <p className="text-xs text-slate-500">Avg Score</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedModule && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedModule(null)}>
          <div className="w-full max-w-3xl bg-[#1e293b] rounded-2xl max-h-[90vh] overflow-y-auto p-6 space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 font-mono">{selectedModule.code}</p>
                <h2 className="text-xl font-bold text-white mt-1">{selectedModule.title}</h2>
                <p className="text-slate-400 mt-2">{selectedModule.description}</p>
              </div>
              <button onClick={() => setSelectedModule(null)} className="text-slate-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className={`badge ${categoryColors[selectedModule.category]}`}>
                {selectedModule.category.replace(/_/g, " ")}
              </span>
              <span className={`badge bg-slate-700 ${difficultyColors[selectedModule.difficulty]}`}>
                {selectedModule.difficulty}
              </span>
              <span className="badge bg-slate-700 text-slate-300">{selectedModule.durationHours} hours</span>
              {selectedModule.isKaizen && <span className="badge bg-purple-900/50 text-purple-300">🔄 Kaizen</span>}
              {selectedModule.isCrossTraining && <span className="badge bg-emerald-900/50 text-emerald-300">🔀 Cross-Training</span>}
            </div>

            {selectedModule.prerequisites.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-slate-300 mb-1">Prerequisites:</p>
                <div className="flex gap-2">
                  {selectedModule.prerequisites.map((p: string) => (
                    <span key={p} className="text-xs px-3 py-1 rounded-full bg-red-900/30 text-red-300 border border-red-800">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Enrollments Table */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Enrollments ({selectedModule.enrollments.length})</h3>
              {selectedModule.enrollments.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Progress</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedModule.enrollments.map((e) => (
                      <tr key={e.id}>
                        <td className="text-white font-medium">{e.employeeName}</td>
                        <td className="text-slate-400">{e.department}</td>
                        <td>
                          <span className={`badge ${
                            e.status === "COMPLETED" ? "bg-emerald-900/50 text-emerald-300" :
                            e.status === "IN_PROGRESS" ? "bg-blue-900/50 text-blue-300" :
                            e.status === "FAILED" ? "bg-red-900/50 text-red-300" :
                            "bg-slate-700 text-slate-300"
                          }`}>
                            {e.status.replace("_", " ")}
                          </span>
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="progress-bar w-20">
                              <div
                                className={`progress-bar-fill ${e.progress === 100 ? "bg-emerald-500" : "bg-blue-500"}`}
                                style={{ width: `${e.progress}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-400">{e.progress}%</span>
                          </div>
                        </td>
                        <td className="text-white font-medium">{e.score ?? "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-slate-500 text-sm">No enrollments yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
