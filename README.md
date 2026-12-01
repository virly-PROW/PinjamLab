# PinjamLab

Aplikasi peminjaman ruang kelas, laboratorium, dan aula sekolah. Dibangun dengan Next.js (App Router), TypeScript, Tailwind, dan Supabase.

## 1. Nama aplikasi dan alamat

- **PinjamLab**: https://pinjamlab-virly.vercel.app
- Repositori: https://github.com/virly-PROW/PinjamLab

## 2. Cara menjalankan

```bash
git clone https://github.com/virly-PROW/PinjamLab.git
cd PinjamLab
npm install
```

1. Jalankan isi `database.sql` di SQL Editor Supabase (tabel, constraint, data contoh, RLS).
2. Buat `.env.local` di akar proyek berisi variabel berikut. Nilainya diisi sendiri dan **tidak disertakan di repositori**:

| Nama variabel | Fungsi | Nilai |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | alamat proyek Supabase | diisi sendiri |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | kunci publik, hanya membaca tabel `ruang` | diisi sendiri |
| `SUPABASE_SECRET_KEY` | kunci rahasia, hanya dipakai di server | diisi sendiri |
| `ADMIN_PASSWORD` | kata sandi login admin | Pinjam123 |
| `SESSION_SECRET` | rahasia penanda tangan cookie sesi admin | diisi sendiri |
3. `npm run dev`, lalu buka `http://localhost:3000`.

## 3. Daftar halaman

| Alamat | Fungsi |
|---|---|
| `/` | Beranda, ruang aktif |
| `/ruang` | Daftar ruang aktif, saring jenis lewat URL (`?jenis=lab`) |
| `/ruang/[id]` | Detail ruang dan jadwal disetujui (tanpa nama peminjam) |
| `/pinjam` | Formulir pengajuan, menghasilkan nomor permohonan |
| `/peminjaman` | Jadwal publik yang disetujui |
| `/cek` | Cek status dengan nomor dan nama (keduanya harus cocok) |
| `/login` | Login admin |
| `/admin` | Daftar permohonan, saring status, Setujui atau Tolak dengan alasan |
| `/admin/ruang` | Tambah ruang, aktifkan atau nonaktifkan, hapus |

## 4. Aturan bisnis dan lapisannya

| Aturan | Lapisan |
|---|---|
| Ruang aktif, tanggal tidak lampau, paling jauh 60 hari, bukan Sabtu atau Minggu | Server |
| Jumlah orang tidak melebihi kapasitas | Server |
| Jam 07:00 sampai 17:00, selesai setelah mulai, durasi paling lama 3 jam | Server dan database |
| Jadwal disetujui tidak boleh bentrok (jam menempel boleh) | Server dan database (exclusion constraint `[)`) |
| Dua permohonan menunggu boleh bentrok, yang bentrok otomatis ditolak saat satu disetujui | Server |
| Menolak wajib alasan minimal 5 huruf | Server dan database |
| Ruang yang pernah dipinjam tidak bisa dihapus | Server (pesan ramah) dan database (`on delete restrict`) |
| Hanya admin yang boleh mengelola permohonan dan ruang | Server (`requireAdmin()`) |

## 5. Keamanan

- **Publishable key** (`lib/supabase.ts`) hanya membaca `ruang`. **Secret key** (`lib/supabase-admin.ts`, `server-only`) hanya di server. Sandi admin dan `SESSION_SECRET` hanya di `lib/sesi.ts`. Tidak ada yang diawali `NEXT_PUBLIC_` kecuali URL dan publishable key, dan `.env*` ada di `.gitignore`.
- **RLS aktif di semua tabel.** `ruang`: kunci publik baca saja. `peminjaman`: kunci publik tidak ada akses.
- **Cara menguji RLS:** panggil API Supabase dengan publishable key. Baca `ruang` berhasil, baca `peminjaman` kosong atau ditolak, tambah atau hapus `ruang` ditolak. Contoh: `curl "$URL/rest/v1/peminjaman?select=*" -H "apikey: $KEY" -H "Authorization: Bearer $KEY"`.
- **Admin dijaga di server:** `requireAdmin()` ada di layout admin, di setiap halaman admin, dan di baris pertama setiap Server Action admin. Cookie sesi `httpOnly`, ditandatangani HMAC, dan punya masa berlaku.
- **Login dibatasi 5 kali percobaan salah**, setelah itu login ditolak selama 1 menit. Hitungan disimpan di cookie.
- Halaman publik tidak pernah mengambil kolom `peminjam`.

## 6. Masalah yang ditemukan

- **Gejala:** `insert` berstatus `ditolak` dengan alasan `null` berhasil, padahal alasan wajib minimal 5 huruf.
- **Penyebab:** `check (status <> 'ditolak' or char_length(alasan_tolak) >= 5)`. Untuk `null`, hasilnya `NULL`, dan Postgres hanya menolak kalau hasilnya `FALSE`.
- **Perbaikan:** `coalesce(char_length(alasan_tolak), 0) >= 5`. Setelah diuji ulang, `insert` tanpa alasan ditolak.

## 7. Bagian yang belum selesai

- Pembatasan login disimpan di cookie, jadi bisa dilewati dengan menghapus cookie atau memakai browser lain, dan tidak berlaku untuk permintaan tanpa cookie. Versi yang kuat memerlukan penyimpanan di server.
- Belum ada tes otomatis, pengujian dilakukan manual.