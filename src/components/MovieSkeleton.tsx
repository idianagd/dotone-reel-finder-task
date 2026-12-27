export default function MovieSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-800 bg-[#0f172a]">
      <div className="aspect-[2/3] w-full bg-slate-800" />
      <div className="space-y-3 p-4">
        <div className="flex justify-between gap-2">
          <div className="h-4 w-2/3 rounded bg-slate-800" />
          <div className="h-4 w-10 rounded-full bg-slate-800" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-slate-800" />
          <div className="h-3 w-4/5 rounded bg-slate-800" />
        </div>
        <div className="flex justify-between pt-2">
          <div className="h-5 w-12 rounded-full bg-slate-800" />
          <div className="h-4 w-14 rounded bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
