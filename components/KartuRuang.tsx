import Link from "next/link";
import {FlaskConical, Landmark, MapPin, Presentation, Users } from "lucide-react";
import type { Ruang } from "@/data/ruang";

const IKON_JENIS = {
  lab: FlaskConical,
  kelas: Presentation,
  aula: Landmark,
} satisfies Record<Ruang["jenis"], object>;

export default function KartuRuang({ ruang }: { ruang: Ruang }) {
  const Ikon = IKON_JENIS[ruang.jenis];

  return (
    <div className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
      {/* Label jenis ruang */}
      <span className="flex items-center gap-1.5 self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase text-blue-700">
        <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
        {ruang.jenis}
      </span>

      <h3 className="mt-4 text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
        {ruang.nama}
      </h3>

      <div className="mt-2 space-y-1.5 text-sm text-slate-500">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {ruang.lokasi}
        </p>
        <p className="flex items-center gap-2">
          <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
          Kapasitas {ruang.kapasitas} orang
        </p>
      </div>

      {/* mt-auto menjaga tombol sejajar, after:inset-0 membuat seluruh kartu bisa diklik */}
      <div className="mt-auto pt-5">
        <Link
          href={`/ruang/${ruang.id}`}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors after:absolute after:inset-0 group-hover:bg-blue-700"
        >
          Lihat Detail
          
        </Link>
      </div>
    </div>
  );
}