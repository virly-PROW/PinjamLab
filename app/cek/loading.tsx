export default function MemuatCek() {
    return (
        <div className="mx-auto max-w-xl animate-pulse">
            <div className="mb-2 h-8 w-80 max-w-full rounded bg-slate-200" />
            <div className="mb-4 h-5 w-96 max-w-full rounded bg-slate-200" />

            <div className="space-y-3 rounded-xl border bg-white p-6">
                {[1, 2].map((i) => (
                <div key={i}>
                    <div className="mb-1 h-5 w-36 rounded bg-slate-200" />
                    <div className="h-[42px] w-full rounded bg-slate-200" />
                </div>
                ))}
            </div>
            <div className="h-10 w-28 rounded bg-slate-200"/>
        </div>
    )
}