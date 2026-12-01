export default function MemuatPinjam() {
    return (
      <div className="mx-auto max-w-xl animate-pulse">
        <div className="mb-2 h-8 w-64 rounded bg-slate-200" />
        <div className="mb-4 h-5 w-80 max-w-full rounded bg-slate-200" />
        <div className="space-y-3 rounded-xl border bg-white p-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <div className="mb-1 h-5 w-28 rounded bg-slate-200" />
              <div className="h-[42px] w-full rounded bg-slate-200" />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            {[1, 2].map((i) => (
              <div key={i}>
                <div className="mb-1 h-5 w-24 rounded bg-slate-200" />
                <div className="h-[42px] w-full rounded bg-slate-200" />
              </div>
            ))}
          </div>
          <div>
            <div className="mb-1 h-5 w-28 rounded bg-slate-200" />
            <div className="h-[42px] w-full rounded bg-slate-200" />
          </div>
          <div className="h-10 w-48 rounded bg-slate-200" />
        </div>
      </div>
    );
  }