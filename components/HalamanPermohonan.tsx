
import {alamatHalamanPermohonan, type SaringanPermohonan } from "@/data/saring-permohonan";
  
  type Props = {
    s: SaringanPermohonan;
    hal: number;
    jumlah: number;
  };
  
  export default function HalamanPermohonan({s , hal, jumlah,
  }: Props) {
    if (jumlah <= 1) return null;
  
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3">
        <p className="text-sm text-slate-500">
          Halaman {hal} dari {jumlah}
        </p>
  
        <div className="flex items-center gap-1">
          <a
            href={alamatHalamanPermohonan(s, hal - 1)}
            aria-disabled={hal === 1}
            className={`rounded-lg border px-3 py-2 text-sm ${
              hal === 1
                ? "pointer-events-none opacity-40"
                : "hover:bg-slate-100"
            }`}
          >
            Previous
          </a>
  
          {Array.from({ length: jumlah }, (_, i) => i + 1).map(
            (nomor) => (
              <a
                key={nomor}
                href={alamatHalamanPermohonan(s, nomor)}
                aria-current={hal === nomor ? "page" : undefined}
                className={`rounded-lg border px-3 py-2 text-sm ${
                  hal === nomor
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "hover:bg-slate-100"
                }`}
              >
                {nomor}
              </a>
            )
          )}
  
          <a
            href={alamatHalamanPermohonan(s, hal + 1)}
            aria-disabled={hal === jumlah}
            className={`rounded-lg border px-3 py-2 text-sm ${
              hal === jumlah
                ? "pointer-events-none opacity-40"
                : "hover:bg-slate-100"
            }`}
          >
            Next
          </a>
        </div>
      </div>
    );
  }
  