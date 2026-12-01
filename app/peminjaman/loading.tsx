export default function MmeuatJadwal() {
    return (
      <div className="animate-pulse">
      <div className="mb-2 h-8 w-64 rounded bg-slate-200" />
      <div className="mb-4 h-5 w-80 max-w-full rounded bg-slate-200" />

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="flex gap-6 border-b bg-slate-50 px-4 py-3">
          <div className="h-5 w-24 rounded bg-slate-200" />
          <div className="h-5 w-16 rounded bg-slate-200" />
          <div className="h-5 w-20 rounded bg-slate-200" />
          <div className="h-5 w-24 rounded bg-slate-200" />
        </div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex gap-6 border-t px-4 py-3">
            <div className="h-5 w-48 rounded bg-slate-200" />
            <div className="h-5 w-28 rounded bg-slate-200" />
            <div className="h-5 w-32 rounded bg-slate-200" />
            <div className="h-5 flex-1 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
    )
}