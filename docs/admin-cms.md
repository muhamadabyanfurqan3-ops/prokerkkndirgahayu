# Panduan CMS Admin

CMS tersedia setelah Supabase lokal atau proyek terkelola dikonfigurasi dan akun admin aktif dibuat. Pendaftaran publik tidak tersedia.

## Akses peran

- **Super Admin** dapat mengelola semua konten, pengaturan situs, dan profil admin.
- **Admin Desa** dapat mengelola profil, perangkat, dusun, pertanian, UMKM, berita, kategori, dan galeri.
- **Editor** hanya dapat membuka modul berita, kategori berita, atau galeri yang diberikan pada `admin_profiles.assigned_modules`.
- Izin diperiksa pada Server Action dan ditegakkan kembali oleh RLS di PostgreSQL.

Untuk membuat profil admin, buat pengguna di Supabase Auth terlebih dahulu. Kemudian tambahkan `user_id`, nama, peran, dan modul editor melalui menu Pengelolaan Admin. Editor menggunakan nama modul database: `news`, `news_categories`, dan `galleries`.

## Modul

CMS memiliki daftar, pencarian, paginasi 20 baris, pembuatan, penyuntingan, penghapusan dengan konfirmasi, dan status draft/terbit/arsip untuk konten yang mendukung publikasi. Form memvalidasi data di server. Informasi kontak dan nama pemilik UMKM memiliki modul terpisah dengan metadata persetujuan publikasi.

Relasi dusun, kelompok tani, UMKM, dan kategori berita dipilih dari data database. Tambahkan data induk sebelum data kontak atau artikel yang merujuk padanya.

## Gambar

Unggah foto JPG, PNG, WebP, atau AVIF maksimal 8 MB. File disimpan di bucket privat `content-media` dalam folder per modul. Simpan formulir setelah unggahan agar path file tercatat pada konten. File publik hanya dapat dibaca ketika direferensikan oleh konten berstatus terbit.

Konten terbit dan arsip menampilkan konfirmasi sebelum disimpan. Nama, kontak, dan foto hanya boleh diterbitkan setelah diperiksa dan disetujui oleh pihak yang berwenang.
