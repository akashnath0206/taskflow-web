export default function TaskSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="card p-4 flex gap-3 animate-pulse">
          <div className="w-5 h-5 rounded-full bg-slate-200 flex-shrink-0 mt-0.5" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-200 rounded w-3/4" />
            <div className="h-3 bg-slate-100 rounded w-1/2" />
            <div className="flex gap-2 mt-1">
              <div className="h-5 bg-slate-100 rounded-full w-16" />
              <div className="h-5 bg-slate-100 rounded-full w-14" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
