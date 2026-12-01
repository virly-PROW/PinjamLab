export default function MemuatDetailRuang(){
    return (
        <article className="animate-pulse rounded-xl border bg-white p-6">
          <div className="h-5 w-14 rounded bg-slate-200" />
          <div className="mt-2 h-9 w-2/3 rounded bg-slate-200" />
          <div className="mt-1 h-6 w-1/3 rounded bg-slate-200" />
          <div className="mt-3 h-6 w-44 rounded bg-slate-200" />
          <div className="mt-4 h-10 w-44 rounded bg-slate-200" />
    
          <section className="mt-8">
            <div className="h-7 w-64 rounded bg-slate-200" />
            <div className="mt-3 divide-y rounded-lg border">
              {[1, 2].map((i) => (
                <div key={i} className="space-y-2 p-3">
                  <div className="h-5 w-56 rounded bg-slate-200" />
                  <div className="h-4 w-72 max-w-full rounded bg-slate-200" />
                </div>
              ))}
            </div>
          </section>
    
          <div className="mt-6 h-5 w-48 rounded bg-slate-200" />
        </article>
      );
}