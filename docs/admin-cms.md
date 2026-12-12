# Panduan CMS Admin

CMS memakai akun `admin_users` pada PostgreSQL, dengan autentikasi Auth.js dan hash kata sandi bcrypt. Tidak tersedia pendaftaran publik. Ikuti [panduan setup database](./database-setup.md) untuk membuat admin awal.

## Akses peran

- **Super Admin** dapat mengelola semua konten, pengaturan situs, dan akun admin.
- **Admin Desa** dapat mengelola profil, perangkat, dusun, pertanian, UMKM, berita, pengumuman, potensi, layanan, kategori, dan galeri.
- **Editor** hanya dapat membuka modul berita, kategori berita, atau galeri yang diberikan pada `admin_users.assigned_modules`.
- Izin diperiksa pada Server Actions, Route Handlers, dan sesi server.

## Modul

CMS menyediakan daftar, pencarian, paginasi, pembuatan, penyuntingan, penghapusan dengan konfirmasi, serta status draft/terbit/arsip untuk konten publik. Form divalidasi di server. Data kontak dan pemilik UMKM punya catatan persetujuan publikasi.

Relasi dusun, kelompok tani, UMKM, dan kategori berita dipilih dari PostgreSQL. Tambahkan data induk sebelum data turunan.

## Gambar dan dokumen

Gambar JPG, PNG, WebP, dan AVIF dibatasi 8 MB. Penyimpanan lokal memakai `public/uploads`; produksi dapat memakai Cloudflare R2. Jangan menautkan gambar sebelum persetujuan publikasi yang sesuai.

Konten yang akan diterbitkan memerlukan pemeriksaan pihak desa. Akun Super Admin yang sedang dipakai tidak dapat menurunkan atau menonaktifkan perannya sendiri.
