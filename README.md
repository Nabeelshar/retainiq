<div align="center">
  <h1>⚡ RetainIQ</h1>
  <p><strong>Open-Source Employee Retention & Training SaaS Platform</strong></p>
  <p>A B2B workforce intelligence dashboard for tracking onboarding, cross-training progression, and turnover prediction — inspired by Japanese Kaizen principles for traditional manufacturing sectors.</p>

  <p>
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#screenshots">Screenshots</a> •
    <a href="#project-structure">Structure</a> •
    <a href="#contributing">Contributing</a> •
    <a href="#license">License</a>
  </p>
</div>

---

## Features

### 🎯 Role-Based Access Control (RBAC)
- **Admin** — Full access to all dashboards, reports, and configurations
- **HR Manager** — Employee management, training oversight, turnover monitoring
- **Floor Worker** — Personal training portal, onboarding progress, performance history

### 📊 Workforce Intelligence Dashboard
- Real-time stat cards (headcount, onboarding, training, risk metrics)
- Retention rate by department (bar chart)
- Turnover risk distribution (donut chart)
- Training progress trend (line chart)
- Top at-risk employees table

### 👥 Employee Management
- Searchable, filterable employee directory
- Department and status filters
- Slide-out detail panel with risk assessment, onboarding progress, training summary, and performance scores

### 📚 Training & Kaizen Modules
- 10 training modules including Kaizen, 5S, Gemba walks
- Category/difficulty filtering
- Enrollment tracking with progress bars
- Cross-training and certification management

### 🔮 Turnover Prediction Engine
- Risk scoring (0–100) with 4 levels: Low, Medium, High, Critical
- Contributing factor analysis
- Recommended retention actions
- Department-level risk aggregation

### 🏭 Department & KPI Management
- Department cards with employee counts and KPI summaries
- Radar chart and bar chart visualizations
- Full KPI table with target vs. current vs. previous values
- Kaizen-aligned performance metrics (retention, productivity, quality, safety, training, satisfaction)

### 📄 PDF Report Generation
- 4 report types: Workforce Summary, Training Overview, Turnover Risk, Department KPI
- Client-side PDF generation with professional formatting
- Auto-generated tables, headers, and page numbering

### 🧑‍🏭 Floor Worker Portal
- Personal onboarding checklist with step-by-step progress
- Active training modules with progress tracking
- Performance trend chart
- Completed training history

### 🛡️ Security & Architecture
- Next.js middleware for route protection
- JWT-based sessions with NextAuth
- Server Components for secure data fetching
- Prisma ORM with type-safe queries
- Password hashing with bcryptjs

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Database** | SQLite (via Prisma ORM) |
| **Auth** | NextAuth.js v4 (JWT + Credentials) |
| **Charts** | Recharts |
| **PDF** | jsPDF + jspdf-autotable |
| **Security** | bcryptjs, Next.js Middleware |

---

## Getting Started

### Prerequisites
- **Node.js** 18+ 
- **npm** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/Nabeelshar/retainiq.git
cd retainiq

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Generate Prisma client
npm run db:generate

# Push database schema to SQLite
npm run db:push

# Seed with demo data
npm run db:seed

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@textile.co` | `password123` |
| **HR Manager** | `hr@textile.co` | `password123` |
| **Floor Worker** | `akira.tanaka@textile.co` | `password123` |
| **Floor Worker** | `yuki.sato@textile.co` | `password123` |

---

## Screenshots

<details>
<summary>Click to expand screenshots</summary>

### Login Page
> Login screen with demo account quick-fill buttons

### Admin Dashboard
> Workforce Intelligence Dashboard with stat cards, retention charts, turnover pie chart, training trends, and at-risk employees

### Employee Management
> Filterable employee table with slide-out detail panel

### Training Modules
> Grid of training modules with Kaizen and cross-training indicators

### Turnover Prediction
> Risk distribution chart with individual risk assessment cards

### Department KPIs
> Department cards with radar and bar chart KPI visualization

### PDF Reports
> One-click PDF generation for stakeholder presentations

### Floor Worker Portal
> Personal training progress, onboarding checklist, and performance trend

</details>

---

## Project Structure

```
├── middleware.ts              # Auth route protection
├── prisma/
│   ├── schema.prisma          # 13 models with complex relationships
│   └── seed.ts                # Demo data (20 employees, 6 depts, etc.)
├── src/
│   ├── app/
│   │   ├── api/               # REST API routes
│   │   │   ├── auth/          # NextAuth endpoints
│   │   │   ├── employees/     # Employee CRUD
│   │   │   ├── stats/         # Dashboard statistics
│   │   │   └── training/      # Training modules
│   │   ├── dashboard/
│   │   │   ├── page.tsx       # Main dashboard (server component)
│   │   │   ├── DashboardClient.tsx
│   │   │   ├── employees/     # Employee management
│   │   │   ├── training/      # Training modules
│   │   │   ├── departments/   # Department & KPI views
│   │   │   ├── turnover/      # Turnover prediction
│   │   │   ├── reports/       # PDF report generation
│   │   │   └── my-training/   # Floor worker portal
│   │   ├── login/            
│   │   └── globals.css        # Dark theme + custom components
│   ├── components/
│   │   ├── Charts.tsx         # 6 Recharts components
│   │   ├── Sidebar.tsx        # Role-aware navigation
│   │   └── Providers.tsx      # NextAuth SessionProvider
│   ├── lib/
│   │   ├── auth.ts            # NextAuth configuration
│   │   ├── prisma.ts          # Prisma singleton client
│   │   └── rbac.ts            # Role-based access control
│   └── types/
│       └── next-auth.d.ts     # Type augmentation
```

---

## Database Schema

The platform uses **13 Prisma models** with complex relationships:

- **Many-to-Many**: Employees ↔ Training Modules (via `TrainingEnrollment`)
- **Many-to-Many**: Departments ↔ KPIs (via `DepartmentKPI`)
- **One-to-One**: Employee ↔ User, Employee ↔ TurnoverRisk, Employee ↔ OnboardingProgress
- **One-to-Many**: Department → Employees, OnboardingProgress → Steps

### Enums
`Role`, `EmployeeStatus`, `OnboardingStatus`, `TrainingCategory`, `Difficulty`, `EnrollmentStatus`, `KPICategory`, `RiskLevel`

---

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/stats` | Dashboard statistics |
| `GET` | `/api/employees` | List employees (filterable) |
| `GET` | `/api/employees/:id` | Employee detail |
| `GET` | `/api/training` | Training modules |
| `POST` | `/api/auth/[...nextauth]` | Authentication |

---

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Kaizen Philosophy

This platform is inspired by **Japanese Kaizen (改善)** continuous improvement principles, adapted for traditional sectors like textile manufacturing:

- **5S Methodology** — Sort, Set in order, Shine, Standardize, Sustain
- **Gemba Walks** — Go to the actual workplace to observe and improve
- **PDCA Cycles** — Plan, Do, Check, Act for iterative improvement
- **Cross-Training** — Multi-skill development for workforce flexibility

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <p>Built with ⚡ by the RetainIQ team</p>
</div>
