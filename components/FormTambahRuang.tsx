
"use client";

import { useActionState, useRef } from "react";
import { tambahRuang, type HasilRuang } from "@/app/admin/action";
import { JENIS_RUANG } from "@/data/ruang";

const kelas = "block w-full rounded-lg border px-3 py-2 text-sm";

export default function FormTambahRuang() {
  const awal: HasilRuang = {
    pesan: "",
    galat: {},
    isian: { nama: "", jenis: "", kapasitas: "", lokasi: "" },
  };

  const [hasil, kirim, sedangKirim] = useActionState(tambahRuang, awal);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Tambah Ruang
        </button>
      </div>

      <dialog
        ref={dialog}
        className="m-auto w-full max-w-lg rounded-xl p-6 backdrop:bg-black/40"
      >
        <form action={kirim} className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Tambah Ruang</h2>

            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100"
            >
              ✕
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Nama ruang
              </label>
              <input
                name="nama"
                defaultValue={hasil.isian.nama}
                className={kelas}
              />
              {hasil.galat.nama && (
                <p className="mt-1 text-xs text-red-600">
                  {hasil.galat.nama}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Jenis
              </label>
              <select
                name="jenis"
                defaultValue={hasil.isian.jenis}
                className={kelas}
              >
                <option value="">Pilih jenis</option>
                {JENIS_RUANG.map((j) => (
                  <option key={j} value={j}>
                    {j.charAt(0).toUpperCase() + j.slice(1)}
                  </option>
                ))}
              </select>
              {hasil.galat.jenis && (
                <p className="mt-1 text-xs text-red-600">
                  {hasil.galat.jenis}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Kapasitas
              </label>
              <input
                name="kapasitas"
                type="number"
                defaultValue={hasil.isian.kapasitas}
                className={kelas}
              />
              {hasil.galat.kapasitas && (
                <p className="mt-1 text-xs text-red-600">
                  {hasil.galat.kapasitas}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Lokasi
              </label>
              <input
                name="lokasi"
                defaultValue={hasil.isian.lokasi}
                className={kelas}
              />
              {hasil.galat.lokasi && (
                <p className="mt-1 text-xs text-red-600">
                  {hasil.galat.lokasi}
                </p>
              )}
            </div>
          </div>

          {hasil.pesan && (
            <p className="text-sm text-red-600">{hasil.pesan}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50"
            >
              Batal
            </button>

            <button
              disabled={sedangKirim}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {sedangKirim ? "Menyimpan..." : "Tambah Ruang"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
