export default function MemuatRuang() {
    return (
     <div className="animate-pulse">
       <div className="mb-4 h-8 w-44 rounded bg-slate-200" />
 
       <div className="mb-4 flex flex-wrap gap-2">
         <div className="h-9 w-20 rounded-full bg-slate-200" />
         <div className="h-9 w-16 rounded-full bg-slate-200" />
         <div className="h-9 w-20 rounded-full bg-slate-200" />
         <div className="h-9 w-16 rounded-full bg-slate-200" />
       </div>
 
       <div className="mb-3 h-5 w-32 rounded bg-slate-200" />
 
       <div className="mb-3 h-5 w-32 rounded bg-slate-200"/>
       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
         {[1, 2, 3, 4, 5].map((i) => (
           <div key={i} className="flex flex-col rounded-xl border bg-white p-4 shadow-sm">
             <div className="h-5 w-12 rounded bg-slate-200" />
             <div className="mt-3 h-7 w-3/4 rounded bg-slate-200" />
             <div className="mt-1 h-5 w-1/2 rounded bg-slate-200" />
             <div className="mt-2 h-5 w-2/3 rounded bg-slate-200" />
             <div className="mt-4 h-8 w-28 rounded bg-slate-200" />
           </div>
         ))}
       </div>
     </div>
    );
 }