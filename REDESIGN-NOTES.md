# Redesign halaman publik Desa Dirgahayu

Pembaruan ini melanjutkan versi redesign Beranda sebelumnya dan memperluas bahasa visual editorial ke halaman Profil Desa, Pemerintahan, Wilayah, Potensi Desa, Informasi, dan Kontak.

## Yang diubah
- Komponen `PageHeader` menjadi hero editorial hijau hutan dengan foto lanskap lokal, judul besar, breadcrumb, dan aksen warna emas.
- Komponen `SectionHeading`, `LinkCard`, `EmptyState`, serta direktori dusun diselaraskan dengan gaya visual baru.
- Halaman Profil Desa, Pemerintahan, Wilayah, Potensi Desa, Informasi, Pengumuman, Galeri, UMKM, dan Kontak mendapat tata letak, jarak, serta kartu yang diperbarui.
- Navigasi aktif disesuaikan agar submenu UMKM, Pengumuman, dan Galeri tetap menandai kategori induknya.

## Yang dipertahankan
- Konten publik dibaca dari data lokal bertipe dan dibangun menjadi file statis.
- Route, slug, metadata, komponen direktori, serta halaman detail yang sudah ada.
- Website tidak memakai CMS, autentikasi admin, API backend, Prisma, atau database.
- Tidak menambahkan dependensi baru.

## Menjalankan
```bash
npm install
npm run dev
```

Foto hero menggunakan `public/images/IMG_0014.JPG.jpeg` yang sudah tersedia di proyek. Pastikan foto tersebut tetap ada.
