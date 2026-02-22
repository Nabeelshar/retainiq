export default function EmployeesLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div>
        <div className="h-8 w-64 bg-slate-700 rounded-lg" />
        <div className="h-4 w-80 bg-slate-800 rounded-lg mt-2" />
      </div>
      <div className="flex gap-3">
        <div className="h-10 w-64 bg-slate-800 rounded-lg" />
        <div className="h-10 w-40 bg-slate-800 rounded-lg" />
        <div className="h-10 w-40 bg-slate-800 rounded-lg" />
      </div>
      <div className="card p-0">
        <div className="h-12 bg-slate-800 rounded-t-xl" />
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-16 border-b border-slate-700 bg-slate-800/30" />
        ))}
      </div>
    </div>
  );
}
