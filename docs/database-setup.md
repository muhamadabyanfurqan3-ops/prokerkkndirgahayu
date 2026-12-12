# PostgreSQL, Prisma, Auth.js, dan penyimpanan berkas

## Persiapan lokal di Windows

1. Salin `.env.example` menjadi `.env` dan atur `AUTH_SECRET`, `ADMIN_EMAIL`, serta `ADMIN_PASSWORD` sendiri. Gunakan kata sandi admin minimal 12 karakter. Jangan commit `.env`.
2. Jalankan PostgreSQL lokal dengan Docker Desktop:

   ```powershell
   docker compose up -d postgres
   ```

3. Pasang paket dan siapkan database:

   ```powershell
   npm install
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

   Migrasi lokal menggunakan `prisma migrate dev`. Untuk deployment, jalankan `npx prisma migrate deploy`.

4. Jalankan situs:

   ```powershell
   npm run dev
   ```

   Buka `http://localhost:3000`. Login tersedia di `/admin/login`.

Perintah `db:seed` memasukkan enam dusun dan nama punduh serta kepala desa yang telah diberikan untuk proyek ini. Data demografi, kontak kantor, dan informasi lain yang belum diverifikasi tidak dibuat. Jika `ADMIN_EMAIL` dan `ADMIN_PASSWORD` disetel, perintah tersebut juga membuat akun super admin pertama satu kali; akun yang sudah ada tidak diubah.

## Auth.js

Login menggunakan kredensial akun di tabel `admin_users`, dengan hash kata sandi bcrypt. Tidak ada endpoint pendaftaran publik. Seluruh route dashboard, Server Actions, dan unggahan memeriksa sesi serta izin modul di server. `AUTH_SECRET` harus berupa nilai acak rahasia dan hanya tersedia di server.

## Berkas

Unggahan gambar disimpan ke `public/uploads` saat konfigurasi R2 belum tersedia. Untuk produksi, isi `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, dan `R2_PUBLIC_URL`. Kredensial R2 tidak menggunakan awalan `NEXT_PUBLIC_`. Berkas PDF administrasi disimpan di lokasi yang sama melalui abstraksi storage dan tidak boleh dipublikasikan tanpa otorisasi yang sesuai.

## Migrasi data lama

Skema Prisma menggantikan tabel dan kebijakan database lama. Rincian pemetaan serta tahapan cutover ada di [rencana migrasi data](./data-migration.md). Jalankan ekspor dan pemeriksaan data sebelum mematikan database lama; jangan menyalin kredensial Auth atau mengganti hash kata sandi lama tanpa alur reset akun.
