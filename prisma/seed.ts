import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── DEPARTMENTS ─────────────────────────────────────────────────────
  const departments = await Promise.all([
    prisma.department.create({
      data: { name: "Weaving", description: "Fabric weaving and loom operations" },
    }),
    prisma.department.create({
      data: { name: "Dyeing & Finishing", description: "Fabric dyeing, printing, and finishing processes" },
    }),
    prisma.department.create({
      data: { name: "Quality Control", description: "Product quality inspection and assurance" },
    }),
    prisma.department.create({
      data: { name: "Spinning", description: "Yarn spinning and preparation" },
    }),
    prisma.department.create({
      data: { name: "Maintenance", description: "Equipment maintenance and facility management" },
    }),
    prisma.department.create({
      data: { name: "Warehouse & Logistics", description: "Raw material storage and finished goods dispatch" },
    }),
  ]);

  const [weaving, dyeing, qc, spinning, maintenance, warehouse] = departments;

  // ─── KPIs ────────────────────────────────────────────────────────────
  const kpis = await Promise.all([
    prisma.kPI.create({
      data: { code: "RET-001", name: "Employee Retention Rate", unit: "%", target: 92, category: "RETENTION", description: "Annual employee retention percentage" },
    }),
    prisma.kPI.create({
      data: { code: "RET-002", name: "Average Tenure", unit: "years", target: 4.5, category: "RETENTION", description: "Average employee tenure in years" },
    }),
    prisma.kPI.create({
      data: { code: "PRD-001", name: "Units Per Hour", unit: "units/hr", target: 150, category: "PRODUCTIVITY", description: "Production output per hour" },
    }),
    prisma.kPI.create({
      data: { code: "PRD-002", name: "Machine Utilization", unit: "%", target: 88, category: "PRODUCTIVITY", description: "Percentage of machine uptime" },
    }),
    prisma.kPI.create({
      data: { code: "QAL-001", name: "Defect Rate", unit: "%", target: 2, category: "QUALITY", description: "Percentage of defective products" },
    }),
    prisma.kPI.create({
      data: { code: "SAF-001", name: "Safety Incidents", unit: "incidents/mo", target: 0, category: "SAFETY", description: "Monthly workplace safety incidents" },
    }),
    prisma.kPI.create({
      data: { code: "TRN-001", name: "Training Completion Rate", unit: "%", target: 85, category: "TRAINING", description: "Percentage of employees completing required training" },
    }),
    prisma.kPI.create({
      data: { code: "SAT-001", name: "Employee Satisfaction", unit: "score", target: 4.2, category: "SATISFACTION", description: "Average satisfaction survey score (1-5)" },
    }),
  ]);

  // ─── DEPARTMENT-KPI MAPPINGS ─────────────────────────────────────────
  const deptKpiMappings = [
    { dept: weaving, kpi: kpis[0], current: 89, previous: 85 },
    { dept: weaving, kpi: kpis[2], current: 142, previous: 138 },
    { dept: weaving, kpi: kpis[3], current: 85, previous: 82 },
    { dept: weaving, kpi: kpis[4], current: 3.1, previous: 3.5 },
    { dept: dyeing, kpi: kpis[0], current: 91, previous: 88 },
    { dept: dyeing, kpi: kpis[2], current: 128, previous: 125 },
    { dept: dyeing, kpi: kpis[4], current: 2.4, previous: 2.8 },
    { dept: dyeing, kpi: kpis[5], current: 1, previous: 2 },
    { dept: qc, kpi: kpis[0], current: 95, previous: 93 },
    { dept: qc, kpi: kpis[4], current: 1.8, previous: 2.1 },
    { dept: qc, kpi: kpis[6], current: 92, previous: 87 },
    { dept: spinning, kpi: kpis[0], current: 86, previous: 83 },
    { dept: spinning, kpi: kpis[2], current: 155, previous: 148 },
    { dept: spinning, kpi: kpis[3], current: 90, previous: 87 },
    { dept: maintenance, kpi: kpis[0], current: 93, previous: 91 },
    { dept: maintenance, kpi: kpis[3], current: 92, previous: 89 },
    { dept: maintenance, kpi: kpis[5], current: 0, previous: 1 },
    { dept: warehouse, kpi: kpis[0], current: 88, previous: 84 },
    { dept: warehouse, kpi: kpis[7], current: 3.8, previous: 3.5 },
  ];

  for (const m of deptKpiMappings) {
    await prisma.departmentKPI.create({
      data: {
        departmentId: m.dept.id,
        kpiId: m.kpi.id,
        currentValue: m.current,
        previousValue: m.previous,
      },
    });
  }

  // ─── TRAINING MODULES ────────────────────────────────────────────────
  const modules = await Promise.all([
    prisma.trainingModule.create({
      data: {
        code: "SAF-101", title: "Workplace Safety Fundamentals", category: "SAFETY",
        difficulty: "BEGINNER", durationHours: 4,
        description: "Basic safety protocols, PPE usage, and emergency procedures",
        skillTags: JSON.stringify(["safety", "ppe", "emergency"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "TEC-201", title: "Loom Operation & Maintenance", category: "TECHNICAL",
        difficulty: "INTERMEDIATE", durationHours: 16,
        description: "Operating industrial looms, basic troubleshooting, and daily maintenance",
        skillTags: JSON.stringify(["loom", "weaving", "machinery"]),
        isCrossTraining: true,
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "TEC-202", title: "Dyeing Process Chemistry", category: "TECHNICAL",
        difficulty: "ADVANCED", durationHours: 24,
        description: "Chemical processes in fabric dyeing, color matching, and waste management",
        skillTags: JSON.stringify(["dyeing", "chemistry", "color"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "KAI-301", title: "Kaizen Fundamentals", category: "KAIZEN",
        difficulty: "BEGINNER", durationHours: 8, isKaizen: true,
        description: "Introduction to Kaizen philosophy: continuous improvement, 5S, and waste elimination (Muda)",
        skillTags: JSON.stringify(["kaizen", "5s", "muda", "continuous-improvement"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "KAI-302", title: "Gemba Walks & Problem Solving", category: "KAIZEN",
        difficulty: "INTERMEDIATE", durationHours: 12, isKaizen: true,
        description: "Go-to-the-source methodology, root cause analysis, and PDCA cycles",
        skillTags: JSON.stringify(["gemba", "pdca", "root-cause", "kaizen"]),
        prerequisites: JSON.stringify(["KAI-301"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "QC-101", title: "Quality Inspection Methods", category: "QUALITY_CONTROL",
        difficulty: "INTERMEDIATE", durationHours: 10,
        description: "Fabric inspection standards, 4-point system, and defect classification",
        skillTags: JSON.stringify(["quality", "inspection", "standards"]),
        isCrossTraining: true,
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "LDR-401", title: "Frontline Leadership", category: "LEADERSHIP",
        difficulty: "ADVANCED", durationHours: 20,
        description: "Team management, shift coordination, and employee mentoring for floor supervisors",
        skillTags: JSON.stringify(["leadership", "management", "mentoring"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "CRS-101", title: "Cross-Department Rotation Program", category: "CROSS_TRAINING",
        difficulty: "INTERMEDIATE", durationHours: 40, isCrossTraining: true,
        description: "Structured rotation across departments to build multi-skill workforce",
        skillTags: JSON.stringify(["cross-training", "multi-skill", "rotation"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "CMP-101", title: "Regulatory Compliance", category: "COMPLIANCE",
        difficulty: "BEGINNER", durationHours: 6,
        description: "Labor laws, environmental regulations, and industry compliance standards",
        skillTags: JSON.stringify(["compliance", "regulations", "legal"]),
      },
    }),
    prisma.trainingModule.create({
      data: {
        code: "TEC-301", title: "Spinning Machine Advanced Operations", category: "TECHNICAL",
        difficulty: "EXPERT", durationHours: 32,
        description: "Advanced spinning techniques, fiber blending, and yarn quality optimization",
        skillTags: JSON.stringify(["spinning", "fiber", "yarn", "advanced"]),
        prerequisites: JSON.stringify(["SAF-101"]),
      },
    }),
  ]);

  // ─── EMPLOYEES ───────────────────────────────────────────────────────
  const employeeData = [
    { code: "EMP-001", first: "Akira", last: "Tanaka", email: "akira.tanaka@textile.co", position: "Senior Loom Operator", dept: weaving, hireDate: "2020-03-15", status: "ACTIVE" as const },
    { code: "EMP-002", first: "Yuki", last: "Sato", email: "yuki.sato@textile.co", position: "Dyeing Specialist", dept: dyeing, hireDate: "2021-07-01", status: "ACTIVE" as const },
    { code: "EMP-003", first: "Kenji", last: "Yamamoto", email: "kenji.yamamoto@textile.co", position: "QC Inspector", dept: qc, hireDate: "2019-11-20", status: "ACTIVE" as const },
    { code: "EMP-004", first: "Haruki", last: "Nakamura", email: "haruki.nakamura@textile.co", position: "Spinning Operator", dept: spinning, hireDate: "2022-01-10", status: "ACTIVE" as const },
    { code: "EMP-005", first: "Mei", last: "Watanabe", email: "mei.watanabe@textile.co", position: "Maintenance Technician", dept: maintenance, hireDate: "2018-06-01", status: "ACTIVE" as const },
    { code: "EMP-006", first: "Sakura", last: "Kobayashi", email: "sakura.kobayashi@textile.co", position: "Warehouse Supervisor", dept: warehouse, hireDate: "2020-09-15", status: "ACTIVE" as const },
    { code: "EMP-007", first: "Ryu", last: "Takahashi", email: "ryu.takahashi@textile.co", position: "Junior Weaver", dept: weaving, hireDate: "2024-08-01", status: "ONBOARDING" as const },
    { code: "EMP-008", first: "Aoi", last: "Ito", email: "aoi.ito@textile.co", position: "Dye House Assistant", dept: dyeing, hireDate: "2023-04-15", status: "ACTIVE" as const },
    { code: "EMP-009", first: "Daichi", last: "Suzuki", email: "daichi.suzuki@textile.co", position: "Quality Lead", dept: qc, hireDate: "2017-02-28", status: "ACTIVE" as const },
    { code: "EMP-010", first: "Hana", last: "Kimura", email: "hana.kimura@textile.co", position: "Spinning Lead", dept: spinning, hireDate: "2019-05-10", status: "ACTIVE" as const },
    { code: "EMP-011", first: "Sota", last: "Hayashi", email: "sota.hayashi@textile.co", position: "Loom Mechanic", dept: maintenance, hireDate: "2021-11-01", status: "ACTIVE" as const },
    { code: "EMP-012", first: "Rin", last: "Morita", email: "rin.morita@textile.co", position: "Logistics Coordinator", dept: warehouse, hireDate: "2022-06-20", status: "ACTIVE" as const },
    { code: "EMP-013", first: "Kaito", last: "Kato", email: "kaito.kato@textile.co", position: "Weaving Trainee", dept: weaving, hireDate: "2025-01-15", status: "ONBOARDING" as const },
    { code: "EMP-014", first: "Mio", last: "Fujita", email: "mio.fujita@textile.co", position: "QC Assistant", dept: qc, hireDate: "2024-03-01", status: "ACTIVE" as const },
    { code: "EMP-015", first: "Yuto", last: "Ogawa", email: "yuto.ogawa@textile.co", position: "Senior Spinner", dept: spinning, hireDate: "2016-08-15", status: "ACTIVE" as const },
    { code: "EMP-016", first: "Nana", last: "Murakami", email: "nana.murakami@textile.co", position: "Dyeing Operator", dept: dyeing, hireDate: "2023-09-01", status: "ACTIVE" as const },
    { code: "EMP-017", first: "Taro", last: "Ishida", email: "taro.ishida@textile.co", position: "Plant Electrician", dept: maintenance, hireDate: "2020-01-20", status: "ACTIVE" as const },
    { code: "EMP-018", first: "Emi", last: "Okamoto", email: "emi.okamoto@textile.co", position: "Fabric Inspector", dept: qc, hireDate: "2022-11-10", status: "ACTIVE" as const },
    { code: "EMP-019", first: "Shin", last: "Hasegawa", email: "shin.hasegawa@textile.co", position: "Weaving Supervisor", dept: weaving, hireDate: "2015-04-01", status: "ACTIVE" as const },
    { code: "EMP-020", first: "Yumi", last: "Nishida", email: "yumi.nishida@textile.co", position: "Training Coordinator", dept: qc, hireDate: "2021-03-15", status: "ACTIVE" as const },
  ];

  const employees = [];
  for (const e of employeeData) {
    const emp = await prisma.employee.create({
      data: {
        employeeCode: e.code,
        firstName: e.first,
        lastName: e.last,
        email: e.email,
        position: e.position,
        departmentId: e.dept.id,
        hireDate: new Date(e.hireDate),
        status: e.status,
      },
    });
    employees.push(emp);
  }

  // ─── USERS (Auth accounts) ──────────────────────────────────────────
  const passwordHash = await hash("password123", 12);

  await prisma.user.create({
    data: {
      email: "admin@textile.co",
      name: "System Administrator",
      passwordHash,
      role: "ADMIN",
    },
  });

  await prisma.user.create({
    data: {
      email: "hr@textile.co",
      name: "HR Manager",
      passwordHash,
      role: "HR",
    },
  });

  // Floor worker with linked employee
  await prisma.user.create({
    data: {
      email: "akira.tanaka@textile.co",
      name: "Akira Tanaka",
      passwordHash,
      role: "FLOOR_WORKER",
      employeeId: employees[0].id,
    },
  });

  await prisma.user.create({
    data: {
      email: "yuki.sato@textile.co",
      name: "Yuki Sato",
      passwordHash,
      role: "FLOOR_WORKER",
      employeeId: employees[1].id,
    },
  });

  // ─── ONBOARDING PROGRESS ────────────────────────────────────────────
  // For EMP-007 (onboarding)
  const onboarding7 = await prisma.onboardingProgress.create({
    data: {
      employeeId: employees[6].id,
      startDate: new Date("2024-08-01"),
      targetEndDate: new Date("2024-10-01"),
      status: "IN_PROGRESS",
    },
  });

  const onboardingSteps = [
    { title: "HR Documentation & Orientation", order: 1, isCompleted: true, completedAt: new Date("2024-08-02"), category: "administrative" },
    { title: "Safety Training (SAF-101)", order: 2, isCompleted: true, completedAt: new Date("2024-08-05"), category: "safety" },
    { title: "Department Tour & Introduction", order: 3, isCompleted: true, completedAt: new Date("2024-08-06"), category: "orientation" },
    { title: "Buddy Assignment & Mentoring Setup", order: 4, isCompleted: true, completedAt: new Date("2024-08-07"), category: "mentoring" },
    { title: "Basic Loom Operation Training", order: 5, isCompleted: false, dueDate: new Date("2024-09-01"), category: "technical" },
    { title: "5S Workplace Organization", order: 6, isCompleted: false, dueDate: new Date("2024-09-10"), category: "kaizen" },
    { title: "Quality Standards Briefing", order: 7, isCompleted: false, dueDate: new Date("2024-09-20"), category: "quality" },
    { title: "30-Day Performance Review", order: 8, isCompleted: false, dueDate: new Date("2024-09-30"), category: "review" },
  ];

  for (const step of onboardingSteps) {
    await prisma.onboardingStep.create({
      data: { onboardingId: onboarding7.id, ...step },
    });
  }

  // For EMP-013 (onboarding)
  const onboarding13 = await prisma.onboardingProgress.create({
    data: {
      employeeId: employees[12].id,
      startDate: new Date("2025-01-15"),
      targetEndDate: new Date("2025-03-15"),
      status: "IN_PROGRESS",
    },
  });

  const onboardingSteps13 = [
    { title: "HR Documentation & Orientation", order: 1, isCompleted: true, completedAt: new Date("2025-01-16"), category: "administrative" },
    { title: "Safety Training (SAF-101)", order: 2, isCompleted: true, completedAt: new Date("2025-01-20"), category: "safety" },
    { title: "Department Tour & Introduction", order: 3, isCompleted: false, dueDate: new Date("2025-02-01"), category: "orientation" },
    { title: "Buddy Assignment & Mentoring Setup", order: 4, isCompleted: false, dueDate: new Date("2025-02-05"), category: "mentoring" },
    { title: "Basic Weaving Theory", order: 5, isCompleted: false, dueDate: new Date("2025-02-15"), category: "technical" },
    { title: "5S Workplace Organization", order: 6, isCompleted: false, dueDate: new Date("2025-02-28"), category: "kaizen" },
  ];

  for (const step of onboardingSteps13) {
    await prisma.onboardingStep.create({
      data: { onboardingId: onboarding13.id, ...step },
    });
  }

  // ─── TRAINING ENROLLMENTS ────────────────────────────────────────────
  const enrollments = [
    { empIdx: 0, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 95, completedAt: new Date("2020-04-15") },
    { empIdx: 0, modIdx: 1, status: "COMPLETED" as const, progress: 100, score: 88, completedAt: new Date("2020-07-20") },
    { empIdx: 0, modIdx: 3, status: "COMPLETED" as const, progress: 100, score: 92, completedAt: new Date("2021-02-10") },
    { empIdx: 0, modIdx: 4, status: "IN_PROGRESS" as const, progress: 65 },
    { empIdx: 0, modIdx: 5, status: "COMPLETED" as const, progress: 100, score: 90, completedAt: new Date("2022-01-15") },
    { empIdx: 1, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 98, completedAt: new Date("2021-07-20") },
    { empIdx: 1, modIdx: 2, status: "COMPLETED" as const, progress: 100, score: 94, completedAt: new Date("2022-03-10") },
    { empIdx: 1, modIdx: 3, status: "IN_PROGRESS" as const, progress: 40 },
    { empIdx: 2, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 100, completedAt: new Date("2019-12-15") },
    { empIdx: 2, modIdx: 5, status: "COMPLETED" as const, progress: 100, score: 96, completedAt: new Date("2020-05-20") },
    { empIdx: 2, modIdx: 3, status: "COMPLETED" as const, progress: 100, score: 91, completedAt: new Date("2021-08-10") },
    { empIdx: 3, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 87, completedAt: new Date("2022-02-20") },
    { empIdx: 3, modIdx: 9, status: "IN_PROGRESS" as const, progress: 30 },
    { empIdx: 4, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 99, completedAt: new Date("2018-07-10") },
    { empIdx: 4, modIdx: 3, status: "COMPLETED" as const, progress: 100, score: 93, completedAt: new Date("2019-11-15") },
    { empIdx: 4, modIdx: 4, status: "COMPLETED" as const, progress: 100, score: 89, completedAt: new Date("2020-06-20") },
    { empIdx: 4, modIdx: 7, status: "IN_PROGRESS" as const, progress: 55 },
    { empIdx: 5, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 92, completedAt: new Date("2020-10-15") },
    { empIdx: 5, modIdx: 8, status: "COMPLETED" as const, progress: 100, score: 88, completedAt: new Date("2021-03-20") },
    { empIdx: 8, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 100, completedAt: new Date("2017-04-15") },
    { empIdx: 8, modIdx: 5, status: "COMPLETED" as const, progress: 100, score: 98, completedAt: new Date("2017-08-20") },
    { empIdx: 8, modIdx: 6, status: "COMPLETED" as const, progress: 100, score: 94, completedAt: new Date("2019-01-15") },
    { empIdx: 8, modIdx: 3, status: "COMPLETED" as const, progress: 100, score: 96, completedAt: new Date("2020-03-10") },
    { empIdx: 9, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 91, completedAt: new Date("2019-06-15") },
    { empIdx: 9, modIdx: 9, status: "COMPLETED" as const, progress: 100, score: 87, completedAt: new Date("2020-11-20") },
    { empIdx: 9, modIdx: 3, status: "IN_PROGRESS" as const, progress: 75 },
    { empIdx: 14, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 96, completedAt: new Date("2016-09-20") },
    { empIdx: 14, modIdx: 9, status: "COMPLETED" as const, progress: 100, score: 99, completedAt: new Date("2017-12-15") },
    { empIdx: 14, modIdx: 6, status: "COMPLETED" as const, progress: 100, score: 91, completedAt: new Date("2019-06-10") },
    { empIdx: 18, modIdx: 0, status: "COMPLETED" as const, progress: 100, score: 97, completedAt: new Date("2015-05-15") },
    { empIdx: 18, modIdx: 1, status: "COMPLETED" as const, progress: 100, score: 98, completedAt: new Date("2015-10-20") },
    { empIdx: 18, modIdx: 6, status: "COMPLETED" as const, progress: 100, score: 95, completedAt: new Date("2017-03-10") },
    { empIdx: 18, modIdx: 3, status: "COMPLETED" as const, progress: 100, score: 94, completedAt: new Date("2018-01-15") },
    { empIdx: 18, modIdx: 4, status: "COMPLETED" as const, progress: 100, score: 92, completedAt: new Date("2019-04-20") },
  ];

  for (const e of enrollments) {
    await prisma.trainingEnrollment.create({
      data: {
        employeeId: employees[e.empIdx].id,
        moduleId: modules[e.modIdx].id,
        status: e.status,
        progress: e.progress,
        score: e.score,
        completedAt: e.completedAt,
        startedAt: e.completedAt ? new Date(e.completedAt.getTime() - 30 * 24 * 60 * 60 * 1000) : new Date(),
      },
    });
  }

  // ─── PERFORMANCE SCORES ──────────────────────────────────────────────
  const periods = ["2024-Q1", "2024-Q2", "2024-Q3", "2024-Q4", "2025-Q1"];
  for (const emp of employees.slice(0, 15)) {
    for (const period of periods) {
      const baseScore = 3.0 + Math.random() * 2.0;
      await prisma.performanceScore.create({
        data: {
          employeeId: emp.id,
          period,
          score: Math.round(baseScore * 10) / 10,
          notes: baseScore > 4 ? "Exceeds expectations" : baseScore > 3 ? "Meets expectations" : "Needs improvement",
        },
      });
    }
  }

  // ─── TURNOVER RISK ───────────────────────────────────────────────────
  const turnoverData = [
    { empIdx: 0, risk: 15, level: "LOW" as const, factors: ["tenure > 4yr", "high performance"], action: "Continue Kaizen mentoring path" },
    { empIdx: 1, risk: 25, level: "LOW" as const, factors: ["good engagement", "recent promotion path"], action: "Enroll in leadership pipeline" },
    { empIdx: 2, risk: 12, level: "LOW" as const, factors: ["high tenure", "department loyalty"], action: "Offer cross-training to prevent burnout" },
    { empIdx: 3, risk: 45, level: "MEDIUM" as const, factors: ["2yr tenure", "limited growth path", "below avg satisfaction"], action: "Discuss career progression, assign mentor" },
    { empIdx: 4, risk: 8, level: "LOW" as const, factors: ["specialist role", "high satisfaction", "long tenure"], action: "Maintain current engagement" },
    { empIdx: 5, risk: 35, level: "MEDIUM" as const, factors: ["repetitive tasks", "moderate satisfaction"], action: "Offer rotation program enrollment" },
    { empIdx: 6, risk: 55, level: "HIGH" as const, factors: ["new hire", "onboarding incomplete", "adjustment period"], action: "Accelerate buddy program, weekly check-ins" },
    { empIdx: 7, risk: 42, level: "MEDIUM" as const, factors: ["limited training access", "shift schedule complaints"], action: "Flexible scheduling, expand training options" },
    { empIdx: 8, risk: 10, level: "LOW" as const, factors: ["leadership role", "high engagement", "long tenure"], action: "Succession planning involvement" },
    { empIdx: 9, risk: 22, level: "LOW" as const, factors: ["stable performance", "team cohesion"], action: "Cross-department project assignment" },
    { empIdx: 10, risk: 38, level: "MEDIUM" as const, factors: ["niche skill set", "market demand high"], action: "Competitive retention package review" },
    { empIdx: 11, risk: 60, level: "HIGH" as const, factors: ["short tenure", "repetitive role", "commute distance"], action: "Remote work options, role enrichment" },
    { empIdx: 12, risk: 70, level: "CRITICAL" as const, factors: ["brand new hire", "slow onboarding", "culture fit uncertain"], action: "Intensive onboarding support, daily mentoring" },
    { empIdx: 13, risk: 30, level: "MEDIUM" as const, factors: ["young career", "seeking growth"], action: "Define clear promotion timeline" },
    { empIdx: 14, risk: 18, level: "LOW" as const, factors: ["expert status", "respected by peers"], action: "Knowledge transfer lead role" },
    { empIdx: 15, risk: 48, level: "MEDIUM" as const, factors: ["below avg pay band", "limited advancement"], action: "Compensation review, skill certification bonus" },
    { empIdx: 16, risk: 20, level: "LOW" as const, factors: ["specialized skills", "good work-life balance"], action: "Continue current development path" },
    { empIdx: 17, risk: 33, level: "MEDIUM" as const, factors: ["moderate engagement", "seeking variety"], action: "Assign to Kaizen improvement team" },
    { empIdx: 18, risk: 5, level: "LOW" as const, factors: ["senior leadership", "institutional knowledge", "high engagement"], action: "Succession planning & mentoring program lead" },
    { empIdx: 19, risk: 28, level: "LOW" as const, factors: ["training focus", "good fit"], action: "Expand training coordinator responsibilities" },
  ];

  for (const t of turnoverData) {
    await prisma.turnoverRisk.create({
      data: {
        employeeId: employees[t.empIdx].id,
        riskScore: t.risk,
        riskLevel: t.level,
        factors: JSON.stringify(t.factors),
        recommendedAction: t.action,
      },
    });
  }

  console.log("✅ Seeding complete!");
  console.log("   📊 6 departments");
  console.log("   👥 20 employees");
  console.log("   📚 10 training modules");
  console.log("   🎯 8 KPIs with department mappings");
  console.log("   🔐 4 user accounts:");
  console.log("      Admin:  admin@textile.co / password123");
  console.log("      HR:     hr@textile.co / password123");
  console.log("      Worker: akira.tanaka@textile.co / password123");
  console.log("      Worker: yuki.sato@textile.co / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
