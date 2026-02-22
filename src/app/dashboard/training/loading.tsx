export default function TrainingLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div>
        <div className="h-8 w-56 bg-slate-700 rounded-lg" />
        <div className="h-4 w-96 bg-slate-800 rounded-lg mt-2" />
      </div>
      <div className="flex gap-3">
        <div className="h-10 w-64 bg-slate-800 rounded-lg" />
        <div className="h-10 w-40 bg-slate-800 rounded-lg" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="card h-64 bg-slate-800" />
        ))}
      </div>
    </div>
  );
}
