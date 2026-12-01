export default function MemuatAdmin() {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-72 rounded bg-slate-200" />
  
        <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4">
          <div className="h-10 w-full max-w-sm rounded-lg bg-slate-200" />
          <div className="h-10 w-36 rounded-lg bg-slate-200" />
          <div className="h-10 w-24 rounded-lg bg-slate-200" />
          <div className="ml-auto h-7 w-32 rounded-full bg-slate-200" />
        </div>
  
        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="flex gap-6 border-b bg-slate-50 px-4 py-3">
            {["w-24", "w-16", "w-20", "w-24", "w-16", "w-12"].map((w, i) => (
              <div key={i} className={`h-4 ${w} rounded bg-slate-200`} />
            ))}
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-start gap-6 border-t px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 shrink-0 rounded-full bg-slate-200" />
                <div className="space-y-1.5">
                  <div className="h-5 w-28 rounded bg-slate-200" />
                  <div className="h-4 w-16 rounded bg-slate-200" />
                </div>
              </div>
              <div className="h-5 w-28 rounded bg-slate-200" />
              <div className="space-y-1.5">
                <div className="h-5 w-44 rounded bg-slate-200" />
                <div className="h-4 w-24 rounded bg-slate-200" />
              </div>
              <div className="h-5 w-40 rounded bg-slate-200" />
              <div className="h-7 w-24 rounded-full bg-slate-200" />
              <div className="h-7 w-28 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    );
  }