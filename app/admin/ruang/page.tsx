import type { Metadata } from "next";
import { Building2, DoorOpen } from "lucide-react";
import { requireAdmin } from "@/lib/sesi";
import { ambilSemuaRuang } from "@/data/ambil";
import { ubahAktifRuang, hapusRuang } from "@/app/admin/action";
import FormTambahRuang from "@/components/FormTambahRuang";

export const metadata: Metadata = {
  title: "Kelola Ruang",
};

export default async function HalamanAdminRuang({
  searchParams,
}: PageProps<"/admin/ruang">) {
  await requireAdmin();

  const { info, galat } = await searchParams;
  const daftar = await ambilSemuaRuang();

  return (
    <div>
      {/* header halaman */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Building2 size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Kelola Ruang
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Atur informasi, kapasitas, dan status ruang yang tersedia.
            </p>
          </div>
        </div>

        <FormTambahRuang />
      </div>

      {/* notifikasi */}
      {typeof info === "string" && (
        <p className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          {info}
        </p>
      )}

      {typeof galat === "string" && (
        <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {galat}
        </p>
      )}

      {/* daftar ruang */}
      <div className="mb-3 flex items-center gap-2">
        <DoorOpen size={19} className="text-slate-500" />
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          {daftar.length} ruang
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[750px] text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-5 py-4 font-semibold">Ruang</th>
              <th className="px-5 py-4 font-semibold">Jenis</th>
              <th className="px-5 py-4 font-semibold">Kapasitas</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {daftar.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-slate-500">
                  Belum ada ruang.
                </td>
              </tr>
            ) : (
              daftar.map((r) => (
                <tr key={r.id} className="transition hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">{r.nama}</p>
                    <p className="mt-1 text-xs text-slate-500">{r.lokasi}</p>
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {r.jenis}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {r.kapasitas}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                        r.aktif
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {r.aktif ? "AKTIF" : "NONAKTIF"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <form action={ubahAktifRuang}>
                        <input type="hidden" name="id" value={r.id} />
                        <input
                          type="hidden"
                          name="aktif"
                          value={String(!r.aktif)}
                        />

                        <button
                          type="submit"
                          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                          {r.aktif ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      </form>

                      <form action={hapusRuang}>
                        <input type="hidden" name="id" value={r.id} />

                        <button
                          type="submit"
                          className="rounded-md border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                        >
                          Hapus
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
