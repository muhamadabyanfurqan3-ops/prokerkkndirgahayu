export type AdminModule =
  | "profil"
  | "pemerintahan"
  | "dusun"
  | "kelompok-tani"
  | "kontak-kelompok-tani"
  | "kelompok-komoditas"
  | "komoditas"
  | "umkm"
  | "pemilik-umkm"
  | "kontak-umkm"
  | "berita"
  | "pengumuman"
  | "potensi"
  | "layanan"
  | "kategori-berita"
  | "galeri"
  | "pengaturan"
  | "admin";

export type FieldDefinition = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "select" | "checkbox" | "image" | "file" | "password";
  required?: boolean;
  options?: { label: string; value: string }[];
  hint?: string;
  defaultChecked?: boolean;
};

export type ModuleDefinition = {
  slug: AdminModule;
  title: string;
  description: string;
  table: string;
  primaryKey: string;
  primaryLabel: string;
  searchColumn: string | null;
  content: boolean;
  fields: FieldDefinition[];
  columns: { key: string; label: string }[];
};

const statusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Terbit", value: "published" },
  { label: "Arsip", value: "archived" },
];

const statusField: FieldDefinition = {
  name: "status",
  label: "Status publikasi",
  type: "select",
  required: true,
  options: statusOptions,
};

export const adminModules: Record<AdminModule, ModuleDefinition> = {
  profil: {
    slug: "profil", title: "Profil Desa", description: "Informasi utama dan profil Desa Dirgahayu.",
    table: "village_profile", primaryKey: "id", primaryLabel: "ID profil", searchColumn: "village_name", content: true,
    fields: [
      { name: "village_name", label: "Nama desa", type: "text", required: true },
      { name: "history", label: "Sejarah", type: "textarea" },
      { name: "name_origin", label: "Asal nama desa", type: "textarea" },
      { name: "vision", label: "Visi", type: "textarea" },
      { name: "mission", label: "Misi (satu poin per baris)", type: "textarea", hint: "Pisahkan setiap butir misi dengan baris baru." },
      { name: "area_hectares", label: "Luas wilayah (hektare)", type: "number" },
      { name: "boundaries", label: "Batas administratif (JSON)", type: "textarea", hint: "Isi arah dan keterangan batas hanya jika sudah diverifikasi; gunakan format JSON." },
      { name: "population_total", label: "Jumlah penduduk", type: "number" },
      { name: "households_total", label: "Jumlah kepala keluarga", type: "number" },
      { name: "office_address", label: "Alamat kantor", type: "textarea" },
      { name: "office_phone", label: "Telepon kantor", type: "text" },
      { name: "official_whatsapp", label: "WhatsApp resmi", type: "text" },
      { name: "office_hours", label: "Jam pelayanan", type: "text" },
      { name: "map_url", label: "Tautan peta", type: "text" },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      { name: "hero_image_path", label: "Foto utama", type: "image" },
      statusField,
    ],
    columns: [{ key: "village_name", label: "Nama desa" }, { key: "status", label: "Status" }, { key: "updated_at", label: "Diperbarui" }],
  },
  pemerintahan: {
    slug: "pemerintahan", title: "Pemerintahan Desa", description: "Kelola profil perangkat desa yang telah diverifikasi.",
    table: "officials", primaryKey: "id", primaryLabel: "ID", searchColumn: "full_name", content: true,
    fields: [
      { name: "full_name", label: "Nama lengkap", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "position_title", label: "Jabatan", type: "text", required: true },
      { name: "responsibilities", label: "Tugas dan tanggung jawab", type: "textarea" },
      { name: "term_start", label: "Awal masa jabatan", type: "date" },
      { name: "term_end", label: "Akhir masa jabatan", type: "date" },
      { name: "dusun_id", label: "Wilayah dusun terkait", type: "select", hint: "Kosongkan jika jabatan tidak terkait dusun tertentu." },
      { name: "photo_path", label: "Foto perangkat", type: "image" }, statusField,
    ],
    columns: [{ key: "full_name", label: "Nama" }, { key: "position_title", label: "Jabatan" }, { key: "status", label: "Status" }],
  },
  dusun: {
    slug: "dusun", title: "Dusun", description: "Kelola informasi wilayah dan punduh.",
    table: "dusuns", primaryKey: "id", primaryLabel: "ID", searchColumn: "name", content: true,
    fields: [
      { name: "name", label: "Nama dusun", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "head_name", label: "Nama punduh", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "geography", label: "Informasi geografis", type: "textarea" },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      { name: "image_path", label: "Foto dusun", type: "image" }, statusField,
    ],
    columns: [{ key: "name", label: "Dusun" }, { key: "head_name", label: "Punduh" }, { key: "status", label: "Status" }],
  },
  "kelompok-tani": {
    slug: "kelompok-tani", title: "Kelompok Tani", description: "Kelola kelompok tani dan informasi pertanian.",
    table: "farmer_groups", primaryKey: "id", primaryLabel: "ID", searchColumn: "name", content: true,
    fields: [
      { name: "name", label: "Nama kelompok", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "dusun_id", label: "Dusun", type: "select" },
      { name: "leader_name", label: "Nama ketua", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "photo_path", label: "Foto kelompok", type: "image" }, statusField,
    ],
    columns: [{ key: "name", label: "Kelompok" }, { key: "leader_name", label: "Ketua" }, { key: "status", label: "Status" }],
  },
  "kontak-kelompok-tani": {
    slug: "kontak-kelompok-tani", title: "Kontak Kelompok Tani", description: "Simpan dan kelola kontak dengan persetujuan publikasi yang tercatat.",
    table: "farmer_group_contacts", primaryKey: "id", primaryLabel: "ID", searchColumn: "contact_value", content: false,
    fields: [
      { name: "farmer_group_id", label: "Kelompok tani", type: "select", required: true },
      { name: "contact_type", label: "Jenis kontak", type: "select", required: true, options: [{ label: "Telepon", value: "phone" }, { label: "WhatsApp", value: "whatsapp" }] },
      { name: "contact_value", label: "Nomor kontak", type: "text", required: true },
      { name: "publication_approved", label: "Saya telah memastikan pemilik mengizinkan kontak ini ditampilkan ke publik", type: "checkbox", hint: "Kontak tanpa persetujuan hanya terlihat oleh pengelola." },
    ],
    columns: [{ key: "farmer_group_id", label: "ID kelompok" }, { key: "contact_type", label: "Jenis" }, { key: "contact_value", label: "Kontak" }, { key: "publication_approved", label: "Disetujui" }],
  },
  "kelompok-komoditas": {
    slug: "kelompok-komoditas", title: "Komoditas Kelompok Tani", description: "Hubungkan kelompok tani dengan komoditas yang memang dikelola.",
    table: "farmer_group_commodities", primaryKey: "farmer_group_id", primaryLabel: "Relasi", searchColumn: null, content: false,
    fields: [
      { name: "farmer_group_id", label: "Kelompok tani", type: "select", required: true },
      { name: "commodity_id", label: "Komoditas", type: "select", required: true },
    ],
    columns: [{ key: "farmer_group_id", label: "Kelompok tani" }, { key: "commodity_id", label: "Komoditas" }],
  },
  komoditas: {
    slug: "komoditas", title: "Komoditas", description: "Kelola informasi komoditas yang sudah diverifikasi.",
    table: "commodities", primaryKey: "id", primaryLabel: "ID", searchColumn: "name", content: true,
    fields: [
      { name: "name", label: "Nama komoditas", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "category", label: "Kategori", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "production_information", label: "Informasi produksi", type: "textarea" },
      { name: "photo_path", label: "Foto komoditas", type: "image" }, statusField,
    ],
    columns: [{ key: "name", label: "Komoditas" }, { key: "category", label: "Kategori" }, { key: "status", label: "Status" }],
  },
  umkm: {
    slug: "umkm", title: "UMKM", description: "Kelola direktori UMKM tanpa membuka data kontak yang belum disetujui.",
    table: "umkm", primaryKey: "id", primaryLabel: "ID", searchColumn: "business_name", content: true,
    fields: [
      { name: "business_name", label: "Nama usaha", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "category", label: "Kategori usaha", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "address", label: "Alamat", type: "textarea" },
      { name: "dusun_id", label: "ID dusun", type: "text" },
      { name: "map_url", label: "Tautan peta", type: "text" },
      { name: "photo_path", label: "Foto usaha", type: "image" }, statusField,
    ],
    columns: [{ key: "business_name", label: "Nama usaha" }, { key: "category", label: "Kategori" }, { key: "status", label: "Status" }],
  },
  "pemilik-umkm": {
    slug: "pemilik-umkm", title: "Nama Pemilik UMKM", description: "Kelola nama pemilik dan catat izin sebelum menampilkannya ke publik.",
    table: "umkm_public_owners", primaryKey: "umkm_id", primaryLabel: "ID UMKM", searchColumn: "owner_name", content: false,
    fields: [
      { name: "umkm_id", label: "Unit UMKM", type: "select", required: true },
      { name: "owner_name", label: "Nama pemilik", type: "text", required: true },
      { name: "publication_approved", label: "Saya telah memastikan pemilik mengizinkan namanya ditampilkan ke publik", type: "checkbox", hint: "Nama tanpa persetujuan hanya terlihat oleh pengelola." },
    ],
    columns: [{ key: "umkm_id", label: "ID UMKM" }, { key: "owner_name", label: "Nama pemilik" }, { key: "publication_approved", label: "Disetujui" }],
  },
  "kontak-umkm": {
    slug: "kontak-umkm", title: "Kontak UMKM", description: "Simpan kontak usaha dan catat izin sebelum dipublikasikan.",
    table: "umkm_contacts", primaryKey: "id", primaryLabel: "ID", searchColumn: "contact_value", content: false,
    fields: [
      { name: "umkm_id", label: "Unit UMKM", type: "select", required: true },
      { name: "contact_type", label: "Jenis kontak", type: "select", required: true, options: [{ label: "Telepon", value: "phone" }, { label: "WhatsApp", value: "whatsapp" }] },
      { name: "contact_value", label: "Nomor kontak", type: "text", required: true },
      { name: "publication_approved", label: "Saya telah memastikan pemilik mengizinkan kontak ini ditampilkan ke publik", type: "checkbox", hint: "Kontak tanpa persetujuan hanya terlihat oleh pengelola." },
    ],
    columns: [{ key: "umkm_id", label: "ID UMKM" }, { key: "contact_type", label: "Jenis" }, { key: "contact_value", label: "Kontak" }, { key: "publication_approved", label: "Disetujui" }],
  },
  berita: {
    slug: "berita", title: "Berita & Informasi", description: "Tulis dan terbitkan berita serta pengumuman desa.",
    table: "news", primaryKey: "id", primaryLabel: "ID", searchColumn: "title", content: true,
    fields: [
      { name: "title", label: "Judul", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "excerpt", label: "Ringkasan", type: "textarea" },
      { name: "content", label: "Isi berita", type: "textarea", required: true },
      { name: "category_id", label: "Kategori berita", type: "select", required: true },
      { name: "author_name", label: "Nama penulis", type: "text" },
      { name: "featured_image_path", label: "Foto utama", type: "image" }, statusField,
    ],
    columns: [{ key: "title", label: "Judul" }, { key: "author_name", label: "Penulis" }, { key: "status", label: "Status" }],
  },
  "kategori-berita": {
    slug: "kategori-berita", title: "Kategori Berita", description: "Atur kategori yang digunakan pada berita desa.",
    table: "news_categories", primaryKey: "id", primaryLabel: "ID", searchColumn: "name", content: false,
    fields: [
      { name: "name", label: "Nama kategori", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "is_active", label: "Tampilkan di publik", type: "checkbox", defaultChecked: true },
    ],
    columns: [{ key: "name", label: "Kategori" }, { key: "slug", label: "Slug" }, { key: "is_active", label: "Aktif" }],
  },
  galeri: {
    slug: "galeri", title: "Galeri", description: "Kelola foto dokumentasi yang disetujui untuk publikasi.",
    table: "galleries", primaryKey: "id", primaryLabel: "ID", searchColumn: "title", content: true,
    fields: [
      { name: "title", label: "Judul foto", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "alt_text", label: "Teks alternatif", type: "text", required: true },
      { name: "category", label: "Kategori", type: "text" },
      { name: "image_path", label: "Foto", type: "image", required: true }, statusField,
    ],
    columns: [{ key: "title", label: "Judul" }, { key: "category", label: "Kategori" }, { key: "status", label: "Status" }],
  },
  pengumuman: {
    slug: "pengumuman", title: "Pengumuman", description: "Kelola pengumuman resmi yang telah diperiksa untuk publikasi.",
    table: "announcements", primaryKey: "id", primaryLabel: "ID", searchColumn: "title", content: true,
    fields: [
      { name: "title", label: "Judul", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "summary", label: "Ringkasan", type: "textarea" },
      { name: "content", label: "Isi pengumuman", type: "textarea", required: true },
      { name: "attachment_path", label: "Lampiran PDF", type: "file", hint: "Berkas PDF maksimal 10 MB." }, statusField,
    ],
    columns: [{ key: "title", label: "Judul" }, { key: "status", label: "Status" }, { key: "published_at", label: "Diterbitkan" }],
  },
  potensi: {
    slug: "potensi", title: "Potensi Desa", description: "Kelola informasi potensi desa yang sudah diverifikasi.",
    table: "village_potentials", primaryKey: "id", primaryLabel: "ID", searchColumn: "title", content: true,
    fields: [
      { name: "title", label: "Nama potensi", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "category", label: "Kategori", type: "text", required: true },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "image_path", label: "Foto", type: "image" }, statusField,
    ],
    columns: [{ key: "title", label: "Nama potensi" }, { key: "category", label: "Kategori" }, { key: "status", label: "Status" }],
  },
  layanan: {
    slug: "layanan", title: "Layanan Publik", description: "Kelola informasi layanan yang tersedia bagi masyarakat.",
    table: "public_services", primaryKey: "id", primaryLabel: "ID", searchColumn: "title", content: true,
    fields: [
      { name: "title", label: "Nama layanan", type: "text", required: true },
      { name: "slug", label: "Slug URL", type: "text", required: true },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "requirements", label: "Persyaratan (satu per baris)", type: "textarea" },
      { name: "procedure", label: "Prosedur", type: "textarea" },
      { name: "schedule", label: "Jadwal", type: "text" }, statusField,
    ],
    columns: [{ key: "title", label: "Layanan" }, { key: "status", label: "Status" }],
  },
  pengaturan: {
    slug: "pengaturan", title: "Pengaturan Situs", description: "Kelola nilai konfigurasi situs yang hanya dapat diakses Super Admin.",
    table: "site_settings", primaryKey: "key", primaryLabel: "Kunci", searchColumn: "key", content: false,
    fields: [
      { name: "key", label: "Kunci pengaturan", type: "text", required: true, hint: "Gunakan huruf kecil dan garis bawah, misalnya nama_situs." },
      { name: "value", label: "Nilai (JSON)", type: "textarea", required: true, hint: "Masukkan JSON yang valid, contohnya: \"\" atau {\"aktif\":true}." },
    ],
    columns: [{ key: "key", label: "Kunci" }, { key: "value", label: "Nilai" }, { key: "updated_at", label: "Diperbarui" }],
  },
  admin: {
    slug: "admin", title: "Pengelolaan Admin", description: "Atur akun dan peran pengelola website desa.",
    table: "admin_users", primaryKey: "id", primaryLabel: "ID pengguna", searchColumn: "email", content: false,
    fields: [
      { name: "email", label: "Email admin", type: "text", required: true },
      { name: "full_name", label: "Nama", type: "text" },
      { name: "password", label: "Kata sandi", type: "password", hint: "Wajib untuk akun baru. Kosongkan saat mengubah akun agar kata sandi tidak berubah." },
      { name: "role", label: "Peran", type: "select", required: true, options: [
        { label: "Admin Desa", value: "admin_desa" }, { label: "Editor", value: "editor" }, { label: "Super Admin", value: "super_admin" },
      ] },
      { name: "assigned_modules", label: "Modul editor", type: "text", hint: "Untuk editor saja: news, news_categories, galleries. Pisahkan dengan koma." },
      { name: "is_active", label: "Akun aktif", type: "checkbox", defaultChecked: true },
    ],
    columns: [{ key: "email", label: "Email" }, { key: "full_name", label: "Nama" }, { key: "role", label: "Peran" }, { key: "is_active", label: "Aktif" }],
  },
};

export function isAdminModule(value: string): value is AdminModule {
  return Object.hasOwn(adminModules, value);
}

const modulePermissions: Record<AdminModule, string | null> = {
  profil: "village_profile",
  pemerintahan: "officials",
  dusun: "dusuns",
  "kelompok-tani": "agriculture",
  "kontak-kelompok-tani": "agriculture",
  "kelompok-komoditas": "agriculture",
  komoditas: "agriculture",
  umkm: "umkm",
  "pemilik-umkm": "umkm",
  "kontak-umkm": "umkm",
  berita: "news",
  pengumuman: "announcements",
  potensi: "village_potentials",
  layanan: "public_services",
  "kategori-berita": "news_categories",
  galeri: "galleries",
  pengaturan: null,
  admin: null,
};

export function canManageModule(
  profile: { role: "super_admin" | "admin_desa" | "editor"; assigned_modules: string[] },
  module: AdminModule,
) {
  if (profile.role === "super_admin" || profile.role === "admin_desa") {
    return !["admin", "pengaturan"].includes(module) || profile.role === "super_admin";
  }

  const permission = modulePermissions[module];
  return permission !== null && profile.assigned_modules.includes(permission);
}
