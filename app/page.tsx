import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FilePlus,
  FlaskConical,
  Landmark,
  Presentation,
} from "lucide-react";
import { ambilRuang } from "@/data/ambil";
import KartuRuang from "@/components/KartuRuang";

const langkah = [
  {
    judul: "Pilih Ruang",
    isi: "Lihat daftar ruang beserta lokasi dan kapasitasnya.",
  },
  {
    judul: "Ajukan Peminjaman",
    isi: "Isi form pengajuan sesuai kebutuhan kegiatanmu.",
  },
  {
    judul: "Cek Status",
    isi: "Pantau perkembangan pengajuanmu di menu Cek Status.",
  },
];

export default async function Beranda() {
  const daftar = await ambilRuang(null);

  const statistik = [
    { jenis: "lab", teks: "Laboratorium", Ikon: FlaskConical },
    { jenis: "kelas", teks: "Ruang Kelas", Ikon: Presentation },
    { jenis: "aula", teks: "Aula", Ikon: Landmark },
  ].map((s) => ({
    ...s,
    jumlah: daftar.filter((r) => r.jenis === s.jenis).length,
  }));

  return (
    <div className="space-y-12 pb-8">
      {/* Hero */}
      <div>
        <section className="flex min-h-[360px] w-full flex-col items-center justify-center gap-7 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 pb-16 pt-12 text-center text-white sm:px-8">
          <div>
            <h1 className="text-3xl font-bold sm:text-5xl">
              Pinjam Ruang dan Laboratorium
            </h1>
            <p className="mt-4 text-base text-blue-100 sm:text-lg">
              Pilih ruang, ajukan peminjaman, dan cek statusnya.
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-blue-100 sm:text-base">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Jam kerja: <span className="font-semibold text-white">07.00 - 17.00</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/pinjam"
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              <FilePlus className="h-4 w-4" aria-hidden="true" />
              Ajukan Peminjaman
            </Link>
            <Link
              href="/ruang"
              className="flex items-center gap-2 rounded-lg px-6 py-3 font-semibold ring-1 ring-white/50 transition hover:bg-white/10"
            >
              Lihat Semua Ruang
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Statistik, menumpuk di atas hero */}
        <div className="relative mx-4 -mt-6 grid grid-cols-3 divide-x divide-slate-100 rounded-xl border border-slate-200 bg-white py-5 shadow-md sm:mx-8">
          {statistik.map(({ jenis, teks, jumlah, Ikon }) => (
            <div key={jenis} className="flex flex-col items-center justify-center gap-1 px-2 text-center sm:flex-row sm:gap-2">
              <Ikon className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <p className="text-lg font-bold text-slate-900">{jumlah}</p>
              <p className="text-xs text-slate-500 sm:text-sm">{teks}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Daftar ruang */}
      <section>
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold">Ruang yang Tersedia</h2>
          <p className="mt-1 text-slate-500">
            Hanya ruang yang sedang aktif yang ditampilkan.
          </p>
        </div>

        {daftar.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-slate-600">
            Belum ada ruang yang tersedia.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {daftar.map((r) => (
              <KartuRuang key={r.id} ruang={r} />
            ))}
          </div>
        )}
      </section>

      {/* Cara meminjam */}
      <section className="mx-auto max-w-xl">
        <h2 className="mb-4 text-center text-2xl font-bold">Cara Meminjam</h2>
        <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-blue-600">
          {langkah.map(({ judul, isi }) => (
            <li key={judul} className="pl-1">
              <span className="font-semibold text-slate-900">{judul}.</span>{" "}
              <span className="text-slate-500">{isi}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}