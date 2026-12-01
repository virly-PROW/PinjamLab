export default function MemuatAdminRuang() {
    return (
        <div className="animate-pulse">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 shrink-0 rounded-xl bg-slate-200" />
            <div className="space-y-2">
              <div className="h-8 w-44 rounded bg-slate-200" />
              <div className="h-5 w-80 max-w-full rounded bg-slate-200" />
            </div>
          </div>
          <div className="h-11 w-40 shrink-0 rounded-lg bg-slate-200" />
        </div>
  
        
        <div className="mb-3 flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-slate-200" />
          <div className="h-6 w-20 rounded-full bg-slate-200" />
        </div>
  
        
        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="grid grid-cols-[2fr_1fr_1fr_1.2fr_2fr] gap-6 border-b bg-slate-50 px-6 py-5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-5 w-20 rounded bg-slate-200" />
            ))}
          </div>
  
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="grid grid-cols-[2fr_1fr_1fr_1.2fr_2fr] items-center gap-6 border-t px-6 py-5"
            >
              <div className="space-y-2">
                <div className="h-5 w-36 rounded bg-slate-200" />
                <div className="h-4 w-28 rounded bg-slate-200" />
              </div>
              <div className="h-5 w-12 rounded bg-slate-200" />
              <div className="h-5 w-10 rounded bg-slate-200" />
              <div className="h-7 w-16 rounded-md bg-slate-200" />
              <div className="flex gap-2">
                <div className="h-10 w-28 rounded-md bg-slate-200" />
                <div className="h-10 w-16 rounded-md bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div> 
    );
}