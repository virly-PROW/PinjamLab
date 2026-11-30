
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/sesi";
import { ambilSemuaPermohonan } from "@/data/ambil";
import { STATUS, bacaStatus } from "@/data/peminjaman";
import { formatTanggal, formatJam } from "@/lib/format";
import AksiPermohonan from "@/components/AksiPermohonan";
import HalamanPermohonan from "@/components/HalamanPermohonan";
import {PER_HALAMAN, bacaSaringanPermohonan} from "@/data/saring-permohonan";

export const metadata: Metadata = { title: "Permohonan" };

const LABEL_STATUS = {
  menunggu: "bg-amber-50 text-amber-700",
  disetujui: "bg-green-50 text-green-700",
  ditolak: "bg-red-50 text-red-700",
} as const;

const TITIK_STATUS = {
  menunggu: "bg-amber-500",
  disetujui: "bg-green-500",
  ditolak: "bg-red-500",
} as const;

export default async function HalamanAdmin({
  searchParams,
}: PageProps<"/admin">) {
  await requireAdmin();

  const s = bacaSaringanPermohonan(await searchParams);
  const status = bacaStatus(s.status);

  const semua = await ambilSemuaPermohonan(status);
  const kata = s.cari.toLowerCase();

  const daftar = kata
    ? semua.filter(
        (p) =>
          p.peminjam.toLowerCase().includes(kata) ||
          p.keperluan.toLowerCase().includes(kata) ||
          (p.ruang?.nama ?? "").toLowerCase().includes(kata) ||
          String(p.id) === kata
      )
    : semua;

  // menghitung jumlah halaman
  const jumlahHalaman = Math.max(
    1,
    Math.ceil(daftar.length / PER_HALAMAN)
  );

  const hal = Math.min(s.hal, jumlahHalaman);

  // mengambil data sesuai halaman
  const terlihat = daftar.slice(
    (hal - 1) * PER_HALAMAN,
    hal * PER_HALAMAN
  );

  const mulai =
    daftar.length === 0
      ? 0
      : (hal - 1) * PER_HALAMAN + 1;

  const akhir = Math.min(
    hal * PER_HALAMAN,
    daftar.length
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">
        Permohonan Peminjaman
      </h1>

      <form
        action="/admin"
        className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4"
      >
        <input
          name="cari"
          defaultValue={s.cari}
          placeholder="Cari peminjam, ruang, keperluan, atau nomor"
          className="w-full max-w-sm rounded-lg border px-3 py-2 text-sm"
        />

        <select
          name="status"
          defaultValue={status ?? ""}
          className="rounded-lg border bg-white px-3 py-2 text-sm"
        >
          <option value="">Semua status</option>
          {STATUS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>

        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          Terapkan
        </button>

        <span className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
          {daftar.length} permohonan
        </span>
      </form>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Peminjam</th>
              <th className="px-4 py-3 font-semibold">Ruang</th>
              <th className="px-4 py-3 font-semibold">Jadwal</th>
              <th className="px-4 py-3 font-semibold">Keperluan</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {terlihat.map((p) => (
              <tr key={p.id} className="align-top">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 px-2 text-xs font-bold text-blue-700">
                      #{p.id}
                    </span>

                    <div>
                      <p className="font-medium">{p.peminjam}</p>
                      <p className="text-xs text-slate-500">
                        {p.jumlah_orang} orang
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 font-medium">
                  {p.ruang?.nama ?? "-"}
                </td>

                <td className="px-4 py-3">
                  <p>{formatTanggal(p.tanggal)}</p>
                  <p className="text-xs text-slate-500">
                    {formatJam(p.mulai)} - {formatJam(p.selesai)}
                  </p>
                </td>

                <td className="px-4 py-3">
                  {p.keperluan}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${LABEL_STATUS[p.status]}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${TITIK_STATUS[p.status]}`}
                    />
                    {p.status.charAt(0).toUpperCase() +
                      p.status.slice(1)}
                  </span>

                  {p.status === "ditolak" &&
                    p.alasan_tolak && (
                      <p className="mt-1 max-w-48 text-xs text-slate-500">
                        {p.alasan_tolak}
                      </p>
                    )}
                </td>

                <td className="px-4 py-3">
                  {p.status === "menunggu" ? (
                    <AksiPermohonan id={p.id} />
                  ) : (
                    <span className="text-slate-400">-</span>
                  )}
                </td>
              </tr>
            ))}

            {daftar.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="p-6 text-center text-slate-500"
                >
                  Tidak ada permohonan yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {daftar.length > 0 && (
        <p className="text-sm text-slate-500">
          Menampilkan {mulai}-{akhir} dari {daftar.length} permohonan
        </p>
      )}

      <HalamanPermohonan
        s={{
          ...s,
          status: status ?? "",
        }}
        hal={hal}
        jumlah={jumlahHalaman}
      />
    </div>
  );
}
