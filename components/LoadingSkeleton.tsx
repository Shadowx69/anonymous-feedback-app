export default function LoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-5 animate-pulse">
          <div className="flex gap-4">
            <div className="w-5 h-5 bg-slate-700 rounded-full mt-0.5 shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="h-3 bg-slate-700 rounded-full w-full" />
              <div className="h-3 bg-slate-700 rounded-full w-4/5" />
              <div className="h-3 bg-slate-700 rounded-full w-3/5" />
              <div className="h-2 bg-slate-800 rounded-full w-20 mt-2" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
