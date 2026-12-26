/** Verified static village content. Edit this file to update the exported site. */
const dusuns = [
  { id: "palumbungan", slug: "palumbungan", name: "Palumbungan", punduh: "Pak Hendi" },
  { id: "gebrong", slug: "gebrong", name: "Gekbrong", punduh: "Bu Ai Nining" },
  { id: "cilongkeang", slug: "cilongkeang", name: "Cilongkeang", punduh: "Pak Yaya Rohana" },
  { id: "trowek", slug: "trowek", name: "Trowek", punduh: " Pak Deni" },
  { id: "cipeusing", slug: "cipeusing", name: "Cipeusing", punduh: "Bu Risma" },
  { id: "cijontang", slug: "cijontang", name: "Cijotang", punduh: "Mak Edah" },
];

type Official = { id: string; slug: string; fullName: string; positionTitle: string; photoUrl?: string | null; dusun: { name: string; slug: string } | null };
type Profile = {
  history: string | null; nameOrigin: string | null; vision: string | null; mission: string[];
  areaHectares: number | null; officeAddress: string | null; populationTotal: number | null;
  householdsTotal: number | null; boundaries: Record<string, string> | null;
  latitude: number | null; longitude: number | null; officePhone: string | null;
  officialWhatsapp: string | null; officeHours: string | null; mapUrl: string | null;
  populationMale: number; populationFemale: number; populationDate: string;
  rwTotal: number; rtTotal: number;
  altitudeMeters: number; averageTemperatureC: number;
  distancesKm: { label: string; value: number }[];
  landUse: { name: string; hectares: number | null }[];
  landUseMapClasses: string[];
  educationCounts: { name: string; count: number }[];
  occupationCounts: { name: string; count: number }[];
  facilities: { category: string; name: string; count: number | null; unit?: string }[];
  businessCounts: { name: string; count: number }[];
  agriculturalProducts: string[];
};
type Gallery = { id: string; imagePath: string; altText: string; category: string | null; title: string; description: string | null };
type Potential = { id: string; imagePath: string | null; title: string; category: string | null; description: string | null };
type Business = { id: string; slug: string; businessName: string; category: string | null; photoPath: string | null; description: string | null; address: string | null; dusun: { name: string } | null; owner: { ownerName: string; publicationApproved: boolean } | null; contacts: { contactType: string; contactValue: string }[] };
type FarmerGroup = { id: string; slug: string; name: string; description: string | null; leaderName: string | null; dusun: { name: string } | null; contacts: { contactType: string; contactValue: string }[]; commodities: { commodity: { name: string; slug: string; status: string } }[] };
type Commodity = { id: string; category: string | null; name: string; description: string | null; productionInformation: string | null };
type AgricultureGalleryPhoto = { id: string; imagePath: string; altText: string; caption: string; dusun: string };
type DusunDetail = {
  history: string | null;
  punduhPhotoPath: string | null;
  punduhSince: number | null;
  featuredCrops: string[];
  neighborhoods: { rw: string; rts: string[] }[];
  gallery: { id: string; imagePath: string; altText: string; caption: string | null }[];
};

function createDusunGallery(slug: string, dusunName: string, filenames: string[]): DusunDetail["gallery"] {
  return filenames.map((filename, index) => ({
    id: `${slug}-gallery-${index + 1}`,
    imagePath: `/images/wilayah/punduh/${filename}`,
    altText: `Dokumentasi Dusun ${dusunName}, foto ${index + 1}`,
    caption: `Dokumentasi Dusun ${dusunName} ${index + 1}`,
  }));
}

const farmerLeaders: [string, string, string][] = [
  ["Pak Misbah", "Palumbungan", "palumbungan"], ["Pak Ujang", "Trowek", "trowek"],
  ["Pak Itang", "Cilongkeang", "cilongkeang"], ["Mak Edah", "Cijotang", "cijontang"],
  ["Pak Enjang", "Gebrong", "gebrong"], ["Pak Ana", "Cipeusing", "cipeusing"],
];

const officials: Official[] = [
  { id: "kepala-desa", slug: "asep-budi-wahyudin", fullName: "Asep Budi Wahyudin", positionTitle: "Kepala Desa", photoUrl: "/images/pejabat/asep-budi-wahyudin.jpeg", dusun: null },
  { id: "sekretaris-desa", slug: "dewi-sekretaris-desa", fullName: "Dewi Rosmawati", positionTitle: "Sekretaris Desa", dusun: null },
  ...farmerLeaders.map(([fullName, dusunName, slug]) => ({ id: `kt-${slug}`, slug: `ketua-kt-${slug}`, fullName, positionTitle: "Ketua Kelompok Tani", dusun: { name: dusunName, slug } })),
  ...dusuns.map((dusun) => ({ id: `punduh-${dusun.slug}`, slug: `punduh-${dusun.slug}`, fullName: dusun.punduh, positionTitle: "Punduh", dusun: { name: dusun.name, slug: dusun.slug } })),
];

const dusunDetails: Record<string, DusunDetail> = {
  palumbungan: { history: null, punduhPhotoPath: "/images/wilayah/punduh/punduh-palumbungan.jpeg", punduhSince: 2018, featuredCrops: ["Jagung", "Kacang Tanah", "Singkong"], neighborhoods: [{ rw: "001", rts: ["001", "002", "003"] }, { rw: "002", rts: ["004", "005", "006"] }], gallery: createDusunGallery("palumbungan", "Palumbungan", ["ppalumbungan (1).jpg", "ppalumbungan (2).jpg", "ppalumbungan (3).jpg", "ppalumbungan (4).jpg"]) },
  trowek: { history: null, punduhPhotoPath: "/images/wilayah/punduh/punduh-trowek.jpeg", punduhSince: 2017, featuredCrops: ["Padi", "Jagung"], neighborhoods: [{ rw: "003", rts: ["001", "002", "003"] }, { rw: "004", rts: ["004", "005", "006"] }], gallery: createDusunGallery("trowek", "Trowek", ["ptrowek (1).jpg", "ptrowek (2).jpg", "ptrowek (3).jpg", "ptrowek (4).jpg"]) },
  gebrong: { history: null, punduhPhotoPath: "/images/wilayah/punduh/punduh-gebrong.png", punduhSince: 2017, featuredCrops: ["Padi", "Jagung", "Kopi", "Kapol"], neighborhoods: [{ rw: "005", rts: ["001", "002"] }, { rw: "006", rts: ["003", "004"] }], gallery: createDusunGallery("gebrong", "Gekbrong", ["pgekbrong (1).jpg", "pgekbrong (2).jpg", "pgekbrong (3).jpg", "pgekbrong (4).jpg"]) },
  cijontang: { history: null, punduhPhotoPath: "/images/wilayah/punduh/punduh-cijotang.png", punduhSince: 2014, featuredCrops: ["Kopi arabika", "Sayuran cabe"], neighborhoods: [{ rw: "007", rts: ["001", "002"] }, { rw: "008", rts: ["003", "004"] }], gallery: createDusunGallery("cijontang", "Cijotang", ["pcijotang1.jpg", "pcijotang2.jpg", "pcijotang3.jpg"]) },
  cipeusing: { history: null, punduhPhotoPath: "/images/wilayah/punduh/pcipeusing1.JPG", punduhSince: 2017, featuredCrops: ["Jagung pipil", "Jagung hibrida kering"], neighborhoods: [{ rw: "009", rts: ["001", "002", "003"] }, { rw: "010", rts: ["004", "005"] }], gallery: createDusunGallery("cipeusing", "Cipeusing", ["pcipeusing (1).JPG", "pcipeusing (2).JPG"]) },
  cilongkeang: { history: null, punduhPhotoPath: "/images/wilayah/punduh/punduh-cilongkeang.jpeg", punduhSince: 2017, featuredCrops: ["Cabai"], neighborhoods: [{ rw: "011", rts: ["001", "002", "003"] }, { rw: "012", rts: ["004", "005"] }], gallery: createDusunGallery("cilongkeang", "Cilongkeang", ["pcilongkeang1.jpg", "pcilongkeang2.jpg", "pcilongkeang3.jpg"]) },
};

const agricultureGallery: AgricultureGalleryPhoto[] = [
  { id: "kp-palumbungan-1", imagePath: "/images/potensi/ketua-tani-palumbungan.jpeg", altText: "Pertemuan dengan Ketua Kelompok Tani Dusun Palumbungan", caption: "Bersama Pak Hendi, Ketua Kelompok Tani Dusun Palumbungan.", dusun: "Palumbungan" },
  { id: "kp-trowek-1", imagePath: "/images/potensi/ketua-tani-trowek.jpeg", altText: "Kelompok KKN 76 bersama Ketua Kelompok Tani Dusun Trowek", caption: "Bersama Pak Ujang, Ketua Kelompok Tani Dusun Trowek.", dusun: "Trowek" },
  { id: "kp-cilongkeang-1", imagePath: "/images/potensi/ketua-tani-cilongkeang.jpg", altText: "Pertemuan dengan Ketua Kelompok Tani Dusun Cilongkeang", caption: "Bersama Pak Itang, Ketua Kelompok Tani Dusun Cilongkeang.", dusun: "Cilongkeang" },
  { id: "kp-gebrong-1", imagePath: "/images/potensi/ketua-tani-gebrong.jpg", altText: "Pertemuan dengan Ketua Kelompok Tani Dusun Gekbrong", caption: "Bersama Pak Enjang, Ketua Kelompok Tani Dusun Gekbrong.", dusun: "Gekbrong" },
  { id: "kp-cipeusing-1", imagePath: "/images/potensi/ketua-tani-cipeusing.jpg", altText: "Pertemuan dengan Ketua Kelompok Tani Dusun Cipeusing", caption: "Bersama Pak Ana, Ketua Kelompok Tani Dusun Cipeusing.", dusun: "Cipeusing" },
  { id: "kp-cijotang-1", imagePath: "/images/potensi/ketua-tani-cijotang.jpg", altText: "Pertemuan dengan Ketua Kelompok Tani Dusun Cijotang", caption: "Bersama Mak Edah, Ketua Kelompok Tani Dusun Cijotang.", dusun: "Cijotang" },
];

export async function getPublishedDusuns() { return dusuns.map(({ slug, name, punduh }) => ({ slug, name: `Dusun ${name}`, punduh, featuredCrops: dusunDetails[slug].featuredCrops })); }
const regionDirectoryPunduhNames: Record<string, string> = { gebrong: "Bu Ai", cilongkeang: "Pak Yaya", trowek: "Pak Deni" };
export async function getPublishedDusunDirectory() {
  return dusuns.map(({ slug, name, punduh }) => ({
    slug,
    name: `Dusun ${name}`,
    punduh: regionDirectoryPunduhNames[slug] ?? punduh,
    featuredCrops: dusunDetails[slug].featuredCrops,
  }));
}
export async function getPublishedVillageLeader() { return { fullName: "Asep Budi Wahyudin", positionTitle: "Kepala Desa" }; }
const villageProfile: Profile = {
  history: "Desa Dirgahayu merupakan desa hasil pemekaran dari Desa Kadipaten pada 2 Juni 1980. Desa ini berada di Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, dan terdiri dari enam wilayah kedusunan: Palumbungan, Trowek, Gekbrong, Cijotang, Cipeusing, dan Cilongkeang.",
  nameOrigin: null,
  vision: "Desa Dirgahayu sebagai lembaga pelayanan masyarakat yang profesional menuju kesejahteraan masyarakat yang berakhlakul karimah, berlandaskan iman dan takwa.",
  mission: [
    "Meningkatkan sumber daya manusia.",
    "Mewujudkan pemberdayaan masyarakat dengan menggali sumber daya alam.",
    "Mewujudkan infrastruktur pembangunan pedesaan untuk mendukung potensi sumber daya alam dan sumber daya manusia.",
    "Meningkatkan pelayanan masyarakat secara maksimal.",
    "Menciptakan suasana ketertiban dan keamanan.",
    "Meningkatkan kerja sama dan disiplin aparatur pemerintah desa.",
    "Menyelenggarakan administrasi pemerintahan desa secara tertib.",
    "Mendorong kemajuan pembangunan fisik dan spiritual serta membuka akses bagi investor dari dalam maupun luar.",
    "Mendorong pendidikan yang membentuk insan intelektual dan mampu menciptakan lapangan pekerjaan.",
    "Membangun kemandirian usaha dan pemanfaatan sumber daya alam agar masyarakat tidak bergantung pada pencarian kerja.",
    "Mendorong tersedianya sarana pendidikan umum dan agama untuk menyiapkan generasi penerus.",
    "Mendorong kemajuan pendidikan formal, nonformal, dan pendidikan agama yang mudah dijangkau.",
  ],
  areaHectares: 650, officeAddress: "V4G8+WC9, Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat 46156", populationTotal: 5168, householdsTotal: 1559,
  boundaries: { utara: "Desa Kadipaten", selatan: "Desa Pasirhuni dan Desa Citamba", timur: "Desa Cibahayu dan Desa Mekarsari", barat: "Desa Kadipaten" },
  latitude: -7.1227006, longitude: 108.1161107, officePhone: "+62 831-8238-7988", officialWhatsapp: null,
  officeHours: "Senin–Kamis 07.45–14.30, Jumat 07.45–13.00, Sabtu 07.45–14.30, Minggu 09.00–17.00",
  mapUrl: "https://maps.app.goo.gl/oFpwYdfeFKYDTKuV7",
  populationMale: 2648, populationFemale: 2520, populationDate: "Januari 2025",
  rwTotal: 12, rtTotal: 28,
  altitudeMeters: 634, averageTemperatureC: 22,
  distancesKm: [{ label: "Jakarta", value: 246 }, { label: "Kantor Provinsi Bandung", value: 80 }, { label: "Kantor Kabupaten Tasikmalaya", value: 37.7 }, { label: "Kantor Kecamatan Kadipaten", value: 8.4 }, { label: "Pasar Cipendeuy", value: 6.5 }, { label: "Pasar Ciawi", value: 9.4 }],
  landUse: [{ name: "Sawah", hectares: 274.8 }, { name: "Pertanian kering", hectares: 337.2 }, { name: "Permukiman dan perkantoran", hectares: 34 }, { name: "Hutan", hectares: null }, { name: "Fasilitas umum", hectares: 4 }],
  landUseMapClasses: ["Hutan", "Kebun", "Ladang", "Permukiman", "Sawah", "Semak belukar"],
  educationCounts: [{ name: "Belum sekolah", count: 825 }, { name: "SD sederajat", count: 2710 }, { name: "SLTP sederajat", count: 1056 }, { name: "SLTA sederajat", count: 550 }, { name: "Diploma I/II", count: 1 }, { name: "Diploma III", count: 1 }, { name: "Diploma IV/S1", count: 25 }],
  occupationCounts: [{ name: "PNS/TNI/Polri", count: 15 }, { name: "Karyawan", count: 75 }, { name: "Buruh", count: 881 }, { name: "Petani/pekebun", count: 727 }, { name: "Peternakan", count: 54 }, { name: "Wiraswasta", count: 457 }, { name: "Pelajar/mahasiswa", count: 1510 }, { name: "Belum bekerja", count: 1449 }],
  facilities: [{ category: "Pendidikan", name: "TK/PAUD", count: 5 }, { category: "Pendidikan", name: "Sekolah dasar", count: 4 }, { category: "Pendidikan", name: "SLTP sederajat", count: 1 }, { category: "Pendidikan", name: "SLTA sederajat", count: null }, { category: "Kesehatan", name: "Posyandu", count: 6 }, { category: "Kesehatan", name: "Bidan", count: 1 }, { category: "Kesehatan", name: "Mantri kesehatan", count: 2 }, { category: "Keagamaan", name: "Masjid", count: 12 }, { category: "Keagamaan", name: "Musala", count: 33 }, { category: "Keagamaan", name: "Pesantren", count: 1 }, { category: "Umum", name: "Jalan", count: 9, unit: "km" }, { category: "Umum", name: "Jembatan", count: 6 }, { category: "Umum", name: "TPU", count: 7 }, { category: "Umum", name: "Irigasi", count: null }],
  businessCounts: [{ name: "Warung", count: 91 }, { name: "Warung kelontongan", count: 8 }, { name: "Bengkel", count: 2 }, { name: "Material", count: 1 }, { name: "Home industri", count: 9 }, { name: "POM mini", count: 6 }, { name: "Fotokopi", count: 2 }, { name: "Huller/penggilingan padi", count: 4 }],
  agriculturalProducts: ["Kopi arabika", "Cabai", "Jagung"],
};

export async function getPublishedVillageProfile(): Promise<Profile> { return villageProfile; }
export async function getPublishedNews(_limit?: number): Promise<{ slug: string; title: string; excerpt: string | null; publishedAt: Date }[]> { return []; }
export async function getPublishedNewsArticle(_slug: string): Promise<null> { return null; }
export async function getPublishedAnnouncements(_limit?: number): Promise<{ slug: string; title: string; summary: string | null; publishedAt: Date }[]> { return []; }
export async function getPublishedAnnouncement(_slug: string): Promise<null> { return null; }
const potentialImages: Record<string, string> = {
  "Kopi arabika": "/images/potensi/kopi-arabika.jpeg",
  Cabai: "/images/potensi/cabai.png",
  Jagung: "/images/potensi/jagung.jpeg",
};
export async function getPublishedPotentials(): Promise<Potential[]> {
  return villageProfile.agriculturalProducts.map((title, index) => ({
    id: `hasil-${index}`,
    title,
    category: "Hasil pertanian",
    description: null,
    imagePath: potentialImages[title] ?? null,
  }));
}
export async function getPublishedAgricultureGallery(): Promise<AgricultureGalleryPhoto[]> { return agricultureGallery; }
export async function getPublishedServices(): Promise<never[]> { return []; }
const homeGallery: Gallery[] = [
  { id: "desa-lanskap", imagePath: "/images/galeri/IMG_0014.jpeg", altText: "Hamparan sawah dan perbukitan di Desa Dirgahayu", category: "Suasana desa", title: "Lanskap Desa Dirgahayu", description: null },
  { id: "dokumentasi-0206", imagePath: "/images/galeri/IMG_0206.jpg", altText: "Dokumentasi kegiatan masyarakat Desa Dirgahayu", category: "Kegiatan desa", title: "Kegiatan masyarakat", description: null },
  { id: "dokumentasi-0209", imagePath: "/images/galeri/IMG_0209.jpg", altText: "Dokumentasi kegiatan di Desa Dirgahayu", category: "Kegiatan desa", title: "Kegiatan Desa Dirgahayu", description: null },
  { id: "dokumentasi-0631", imagePath: "/images/galeri/IMG_0631.jpg", altText: "Warga mengikuti kegiatan bersama di Desa Dirgahayu", category: "Kegiatan desa", title: "Belajar dan berkegiatan bersama", description: null },
  { id: "dokumentasi-0820", imagePath: "/images/galeri/IMG_0820.jpg", altText: "Dokumentasi suasana dan kegiatan Desa Dirgahayu", category: "Kegiatan desa", title: "Dokumentasi desa", description: null },
  { id: "dokumentasi-8221", imagePath: "/images/galeri/IMG_8221.jpg", altText: "Dokumentasi kegiatan masyarakat di Desa Dirgahayu", category: "Kegiatan desa", title: "Kebersamaan warga", description: null },
];
export async function getPublishedGalleries(): Promise<Gallery[]> { return homeGallery; }
export async function getPublishedBusinesses(): Promise<Business[]> { return []; }
export async function getPublishedBusiness(_slug: string): Promise<Business | null> { return null; }
export async function getPublishedCommodities(): Promise<Commodity[]> { return []; }
export async function getPublishedFarmerGroups(): Promise<FarmerGroup[]> { return []; }
export async function getPublishedFarmerGroup(_slug: string): Promise<FarmerGroup | null> { return null; }
export async function getPublishedOfficials() { return officials; }
export async function getPublishedOfficial(slug: string) { return officials.find((official) => official.slug === slug) ?? null; }
export async function getPublishedDusun(slug: string) {
  const dusun = dusuns.find((item) => item.slug === slug);
  if (!dusun) return null;
  const details = dusunDetails[dusun.slug];
  return {
    ...dusun,
    headName: dusun.punduh,
    positionTitle: "Punduh",
    description: null,
    officials: [{ fullName: dusun.punduh, positionTitle: "Punduh" }],
    ...details,
  };
}
