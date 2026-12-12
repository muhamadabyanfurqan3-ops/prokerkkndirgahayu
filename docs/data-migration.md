# Rencana migrasi data Supabase ke PostgreSQL Prisma

## Pemetaan

| Sumber data lama | Tujuan Prisma/PostgreSQL | Perlakuan |
| --- | --- | --- |
| `village_profile` | `village_profile` | Pertahankan UUID, kolom profil, batas JSON, status, dan waktu publikasi. |
| `dusuns` | `dusuns` | Pertahankan slug dan UUID agar relasi perangkat serta UMKM tetap terhubung. |
| `officials` | `officials` | Petakan nama, jabatan, dusun, foto, dan status. |
| `news_categories`, `news` | `news_categories`, `news` | Migrasikan kategori dahulu, lalu berita beserta `category_id`. |
| `galleries`, `site_settings` | `galleries`, `site_settings` | Pertahankan slug, status, persetujuan publikasi, dan nilai JSON. |
| `farmer_groups`, `farmer_group_contacts`, `commodities`, `farmer_group_commodities` | Tabel dengan nama sama | Migrasikan dusun dan komoditas induk sebelum relasi/kontak. |
| `umkm`, `umkm_public_owners`, `umkm_contacts` | Tabel dengan nama sama | Migrasikan UMKM sebelum pemilik dan kontak; pertahankan kolom persetujuan publikasi. |
| `auth.users` + `admin_profiles` | `admin_users` | Pindahkan email, nama, peran, status, dan modul. Password lama tidak disalin; admin mengatur ulang kata sandi. |
| Storage `content-media` dan `admin-documents` | local uploads / Cloudflare R2 | Salin objek dan pertahankan object key yang dirujuk kolom gambar/dokumen. |

## Cutover yang aman

1. Bekukan perubahan konten, lalu ekspor tabel lama sebagai CSV/SQL dan simpan backup terpisah.
2. Terapkan migrasi Prisma ke database PostgreSQL tujuan.
3. Impor tabel berurutan sesuai relasi di atas. Pertahankan UUID, slug, nilai status, timestamp, dan kolom persetujuan; verifikasi jumlah baris dan foreign key setelah impor.
4. Salin semua objek storage ke penyimpanan baru dan verifikasi setiap object key yang direferensikan bisa dibaca oleh jalur aplikasi.
5. Buat ulang akun admin dengan kata sandi baru, verifikasi setiap peran dan izin, lalu cek halaman publik serta tindakan CMS.
6. Alihkan `DATABASE_URL` dan konfigurasi storage setelah pemeriksaan penerimaan; simpan backup sampai cutover disetujui.

Migrasi otomatis terhadap database lama belum dijalankan karena kredensial/ekspor sumber tidak disediakan. Database Docker lokal dimulai dengan data dasar terverifikasi yang dibuat oleh `prisma/seed.ts`; data aplikasi lainnya perlu diekspor dari sumber lama dan diimpor sesuai urutan di atas sebelum cutover produksi.
