"use client";

import { useState } from "react";

interface ReportData {
  totalEmployees: number;
  departments: {
    name: string;
    employees: number;
    kpis: { name: string; current: number; target: number; unit: string }[];
  }[];
  trainingModules: {
    code: string;
    title: string;
    category: string;
    enrollments: number;
  }[];
  riskSummary: { low: number; medium: number; high: number; critical: number };
  highRiskEmployees: {
    name: string;
    department: string;
    riskScore: number;
    riskLevel: string;
    action: string;
  }[];
}

type ReportType = "workforce-summary" | "training-overview" | "turnover-risk" | "department-kpi";

const reportTypes: { id: ReportType; title: string; description: string; icon: string }[] = [
  {
    id: "workforce-summary",
    title: "Workforce Summary Report",
    description: "Complete overview of workforce demographics, department distribution, and headcount metrics",
    icon: "👥",
  },
  {
    id: "training-overview",
    title: "Training & Development Report",
    description: "Training module enrollment, completion rates, and Kaizen program progress",
    icon: "📚",
  },
  {
    id: "turnover-risk",
    title: "Turnover Risk Assessment Report",
    description: "Employee risk distribution, high-risk individuals, and recommended retention actions",
    icon: "⚠️",
  },
  {
    id: "department-kpi",
    title: "Department KPI Report",
    description: "KPI performance by department with target comparison and trend analysis",
    icon: "📊",
  },
];

export default function ReportsClient({ data }: { data: ReportData }) {
  const [generating, setGenerating] = useState<string | null>(null);

  async function generatePDF(type: ReportType) {
    setGenerating(type);

    // Dynamic import jsPDF to keep bundle size down
    const { default: jsPDF } = await import("jspdf");
    const { default: autoTable } = await import("jspdf-autotable");

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const now = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    // Header
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 40, "F");
    doc.setTextColor(248, 250, 252);
    doc.setFontSize(20);
    doc.text("RetainIQ", 14, 18);
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text("Employee Retention & Training Platform", 14, 26);
    doc.text(`Generated: ${now}`, 14, 34);

    doc.setTextColor(15, 23, 42);
    let y = 50;

    if (type === "workforce-summary") {
      doc.setFontSize(16);
      doc.text("Workforce Summary Report", 14, y);
      y += 12;
      doc.setFontSize(11);
      doc.text(`Total Employees: ${data.totalEmployees}`, 14, y);
      y += 8;
      doc.text(`Departments: ${data.departments.length}`, 14, y);
      y += 12;

      autoTable(doc, {
        startY: y,
        head: [["Department", "Employees", "% of Workforce"]],
        body: data.departments.map((d) => [
          d.name,
          d.employees.toString(),
          `${Math.round((d.employees / data.totalEmployees) * 100)}%`,
        ]),
        theme: "grid",
        headStyles: { fillColor: [30, 41, 59] },
      });
    }

    if (type === "training-overview") {
      doc.setFontSize(16);
      doc.text("Training & Development Report", 14, y);
      y += 12;
      doc.setFontSize(11);
      doc.text(`Total Training Modules: ${data.trainingModules.length}`, 14, y);
      y += 12;

      autoTable(doc, {
        startY: y,
        head: [["Code", "Module Title", "Category", "Enrollments"]],
        body: data.trainingModules.map((m) => [
          m.code,
          m.title,
          m.category.replace(/_/g, " "),
          m.enrollments.toString(),
        ]),
        theme: "grid",
        headStyles: { fillColor: [30, 41, 59] },
      });
    }

    if (type === "turnover-risk") {
      doc.setFontSize(16);
      doc.text("Turnover Risk Assessment Report", 14, y);
      y += 12;
      doc.setFontSize(11);
      doc.text(`Risk Distribution — Low: ${data.riskSummary.low}, Medium: ${data.riskSummary.medium}, High: ${data.riskSummary.high}, Critical: ${data.riskSummary.critical}`, 14, y);
      y += 12;

      if (data.highRiskEmployees.length > 0) {
        doc.setFontSize(13);
        doc.text("High & Critical Risk Employees", 14, y);
        y += 8;

        autoTable(doc, {
          startY: y,
          head: [["Employee", "Department", "Risk Score", "Risk Level", "Recommended Action"]],
          body: data.highRiskEmployees.map((e) => [
            e.name,
            e.department,
            `${e.riskScore}%`,
            e.riskLevel,
            e.action,
          ]),
          theme: "grid",
          headStyles: { fillColor: [30, 41, 59] },
          columnStyles: { 4: { cellWidth: 50 } },
        });
      }
    }

    if (type === "department-kpi") {
      doc.setFontSize(16);
      doc.text("Department KPI Report", 14, y);
      y += 12;

      for (const dept of data.departments) {
        if (y > 250) {
          doc.addPage();
          y = 20;
        }

        doc.setFontSize(13);
        doc.text(dept.name, 14, y);
        y += 8;

        if (dept.kpis.length > 0) {
          autoTable(doc, {
            startY: y,
            head: [["KPI", "Current", "Target", "Status"]],
            body: dept.kpis.map((k) => {
              const isLower = k.name.includes("Defect") || k.name.includes("Incident");
              const onTarget = isLower ? k.current <= k.target : k.current >= k.target;
              return [
                k.name,
                `${k.current}${k.unit}`,
                `${k.target}${k.unit}`,
                onTarget ? "✓ On Target" : "✗ Below Target",
              ];
            }),
            theme: "grid",
            headStyles: { fillColor: [30, 41, 59] },
          });
          y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 12;
        }
      }
    }

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(
        `RetainIQ — Confidential | Page ${i} of ${pageCount}`,
        pageWidth / 2,
        doc.internal.pageSize.getHeight() - 10,
        { align: "center" }
      );
    }

    doc.save(`retainiq-${type}-${new Date().toISOString().split("T")[0]}.pdf`);
    setGenerating(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Report Generation</h1>
        <p className="text-slate-400 mt-1">
          Generate and download comprehensive PDF reports for stakeholder presentations
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <p className="text-2xl font-bold text-white">{data.totalEmployees}</p>
          <p className="text-xs text-slate-500">Total Employees</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-blue-400">{data.trainingModules.length}</p>
          <p className="text-xs text-slate-500">Training Modules</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-amber-400">{data.riskSummary.high + data.riskSummary.critical}</p>
          <p className="text-xs text-slate-500">High Risk Employees</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-emerald-400">{data.departments.length}</p>
          <p className="text-xs text-slate-500">Departments</p>
        </div>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map((report) => (
          <div key={report.id} className="card flex flex-col">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">{report.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{report.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{report.description}</p>
              </div>
            </div>
            <div className="mt-auto pt-4 border-t border-slate-700">
              <button
                onClick={() => generatePDF(report.id)}
                disabled={generating === report.id}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {generating === report.id ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download PDF
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Preview: High Risk Employees */}
      {data.highRiskEmployees.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            Preview: High & Critical Risk Employees ({data.highRiskEmployees.length})
          </h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Risk Score</th>
                <th>Level</th>
                <th>Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              {data.highRiskEmployees.map((e, i) => (
                <tr key={i}>
                  <td className="text-white font-medium">{e.name}</td>
                  <td className="text-slate-400">{e.department}</td>
                  <td className="text-white font-bold">{e.riskScore}%</td>
                  <td>
                    <span className={`badge ${e.riskLevel === "CRITICAL" ? "risk-critical" : "risk-high"}`}>
                      {e.riskLevel}
                    </span>
                  </td>
                  <td className="text-slate-300 text-sm">{e.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
