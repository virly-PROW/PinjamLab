import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { sesiValid } from "@/lib/sesi";
import FormLogin from "@/components/FormLogin";

export const metadata: Metadata = { title: "Login Admin" };

export default async function HalamanLogin() {
  // Sudah login: tidak perlu melihat form lagi
  if (await sesiValid()) redirect("/admin");

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-10 shadow-lg shadow-slate-200/60">
        {/* Judul */}
        <div className="mb-6 flex flex-col items-center text-center">
          <h1 className="text-3xl font-bold text-slate-900">Login Admin</h1>
          <p className="mt-2 text-base text-slate-500">
            Halaman ini khusus pengelola peminjaman.
          </p>
        </div>

        <FormLogin />
      </div>
    </div>
  );
}