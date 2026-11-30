export const PER_HALAMAN = 10;

export type SaringanPermohonan = {
  cari: string;
  status: string;
  hal: number;
};

type IsiURL = {
  [kunci: string]: string | string[] | undefined;
};

export function bacaSaringanPermohonan(
  isi: IsiURL
): SaringanPermohonan {
  const teks = (kunci: string) => {
    const nilai = isi[kunci];
    return typeof nilai === "string" ? nilai : "";
  };

  const hal = Number(teks("hal"));

  return {
    cari: teks("cari").trim().slice(0, 50),
    status: teks("status"),
    hal: Number.isInteger(hal) && hal >= 1 ? hal : 1,
  };
}

// membuat alamat halaman
export function alamatHalamanPermohonan(
  s: SaringanPermohonan,
  hal: number
) {
  const q = new URLSearchParams();

  if (s.cari) q.set("cari", s.cari);
  if (s.status) q.set("status", s.status);
  if (hal > 1) q.set("hal", String(hal));

  const teks = q.toString();

  return teks ? `/admin?${teks}` : "/admin";
}
