import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilRuangById, ambilJadwalRuang } from "@/data/ambil";
import { formatTanggal, formatJam } from "@/lib/format";

const WARNA_JENIS = {
  lab: "bg-blue-100 text-blue-700",
  kelas: "bg-green-100 text-green-700",
  aula: "bg-purple-100 text-purple-700",
} as const;

const LATAR_JENIS = {
  lab: "from-blue-50",
  kelas: "from-green-50",
  aula: "from-purple-50",
} as const;

export async function generateMetadata({
  params,
}: PageProps<"/ruang/[id]">): Promise<Metadata> {
  const { id } = await params;
  const ruang = await ambilRuangById(Number(id));
  if (!ruang) return { title: "Ruang tidak ditemukan" };
  return {
    title: ruang.nama,
    description: `${ruang.jenis} di ${ruang.lokasi}, kapasitas ${ruang.kapasitas} orang.`,
  };
}

export default async function DetailRuang({
  params,
}: PageProps<"/ruang/[id]">) {
  const { id } = await params;
  const ruang = await ambilRuangById(Number(id));
  if (!ruang) notFound();

  const jadwal = await ambilJadwalRuang(ruang.id);

  return (
    <article className="overflow-hidden rounded-2xl border bg-white">
      {/* Kepala */}
      <div
        className={`flex flex-wrap items-start justify-between gap-4 bg-gradient-to-b ${LATAR_JENIS[ruang.jenis]} to-white p-6`}
      >
        <div>
          <span
            className={`rounded px-2 py-0.5 text-xs font-bold uppercase ${WARNA_JENIS[ruang.jenis]}`}
          >
            {ruang.jenis}
          </span>
          {!ruang.aktif && (
            <span className="ml-2 rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
              Nonaktif
            </span>
          )}
          <h1 className="mt-2 text-3xl font-bold">{ruang.nama}</h1>
          <p className="mt-1 text-slate-500">{ruang.lokasi}</p>
        </div>

        {ruang.aktif ? (
          <Link
            href={`/pinjam?ruang=${ruang.id}`}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            Ajukan peminjaman
          </Link>
        ) : (
          <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
            Ruang ini sedang tidak dapat dipinjam.
          </p>
        )}
      </div>

      <div className="space-y-8 p-6">
        {/* Ringkasan */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Kapasitas
            </p>
            <p className="mt-1 text-2xl font-bold">{ruang.kapasitas}</p>
            <p className="text-sm text-slate-500">orang</p>
          </div>
          <div className="rounded-xl border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Jam Kerja 
            </p>
            <p className="mt-1 text-lg font-bold">07.00 - 17.00</p>
          </div>
        </div>

        {/* Jadwal */}
        <section>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold">Jadwal yang sudah disetujui</h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-sm text-slate-600">
              {jadwal.length}
            </span>
          </div>

          {jadwal.length === 0 ? (
            <p className="mt-3 rounded-lg border border-dashed p-4 text-slate-500">
              Belum ada jadwal yang disetujui untuk ruang ini.
            </p>
          ) : (
            <ul className="mt-3 divide-y rounded-xl border">
              {jadwal.map((j) => (
                <li key={j.id} className="flex items-center gap-4 p-3">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <span className="text-xl font-bold leading-none">
                      {Number(j.tanggal.slice(8, 10))}
                    </span>
                    <span className="text-xs uppercase">
                      {new Date(j.tanggal + "T00:00:00").toLocaleDateString("id-ID", {
                        month: "short",
                      })}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{formatTanggal(j.tanggal)}</p>
                    <p className="text-sm text-slate-600">
                      {formatJam(j.mulai)} - {formatJam(j.selesai)} · {j.keperluan}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <Link href="/ruang" className="inline-block text-blue-600 hover:underline">
          ← Kembali ke daftar ruang
        </Link>
      </div>
    </article>
  );
}