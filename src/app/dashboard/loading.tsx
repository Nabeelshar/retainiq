export default function DashboardLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header skeleton */}
      <div>
        <div className="h-8 w-80 bg-slate-700 rounded-lg" />
        <div className="h-4 w-96 bg-slate-800 rounded-lg mt-2" />
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl bg-slate-800 p-5 h-24" />
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card h-[350px] bg-slate-800" />
        <div className="card h-[350px] bg-slate-800" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card h-[350px] bg-slate-800" />
        <div className="card h-[300px] bg-slate-800" />
      </div>
    </div>
  );
}
