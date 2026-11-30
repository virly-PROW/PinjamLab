"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  DoorOpen,
  FilePlus,
  FlaskConical,
  House,
  Menu,
  SearchCheck,
  ShieldCheck,
  X,
} from "lucide-react";

const menu = [
  { href: "/", teks: "Beranda", Ikon: House },
  { href: "/ruang", teks: "Ruang", Ikon: DoorOpen },
  { href: "/peminjaman", teks: "Jadwal", Ikon: CalendarDays },
  { href: "/pinjam", teks: "Ajukan", Ikon: FilePlus },
  { href: "/cek", teks: "Cek Status", Ikon: SearchCheck },
  { href: "/admin", teks: "Admin", Ikon: ShieldCheck },
];

export default function Navbar() {
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);

  // "/" hanya aktif kalau persis "/", sisanya aktif juga di halaman turunannya
  const aktif = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setBuka(false)}
          className="flex items-center gap-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
            <FlaskConical className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold text-slate-900">
            Pinjam<span className="text-blue-600">Lab</span>
          </span>
        </Link>

        {/* Menu desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          {menu.map(({ href, teks, Ikon }) => (
            <Link
              key={href}
              href={href}
              aria-current={aktif(href) ? "page" : undefined}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                aktif(href)
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              <Ikon className="h-4 w-4" aria-hidden="true" />
              {teks}
            </Link>
          ))}
        </div>

        {/* Tombol hamburger (HP & tablet) */}
        <button
          type="button"
          onClick={() => setBuka(!buka)}
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          aria-expanded={buka}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          {buka ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      {buka && (
        <div className="space-y-1 border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          {menu.map(({ href, teks, Ikon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setBuka(false)}
              aria-current={aktif(href) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium transition-colors ${
                aktif(href)
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              <Ikon className="h-5 w-5" aria-hidden="true" />
              {teks}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}