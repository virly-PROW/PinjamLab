"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff, LoaderCircle, Lock, LogIn, CircleAlert } from "lucide-react";
import { login, type HasilLogin } from "@/app/login/action";

export default function FormLogin() {
  const awal: HasilLogin = { galat: "" };
  const [hasil, kirim, sedangKirim] = useActionState(login, awal);
  const [lihat, setLihat] = useState(false);

  return (
    <form action={kirim} className="space-y-4">
      <div>
        <label htmlFor="sandi" className="mb-1.5 block text-base font-medium text-slate-700">
          Sandi admin
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="sandi"
            name="sandi"
            type={lihat ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Masukkan sandi"
            className="block w-full rounded-lg border border-slate-300 py-3 pl-11 pr-12 text-base outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>

      {hasil.galat && (
        <p role="alert" className="flex items-center gap-2 text-sm text-red-600">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {hasil.galat}
        </p>
      )}

      <button
        type="submit"
        disabled={sedangKirim}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sedangKirim ? (
          <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <LogIn className="h-5 w-5" aria-hidden="true" />
        )}
        {sedangKirim ? "Memeriksa..." : "Masuk"}
      </button>
    </form>
  );
}