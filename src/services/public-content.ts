/** Verified static village content. Edit this file to update the exported site. */
const dusuns = [
  { id: "palumbungan", slug: "palumbungan", name: "Palumbungan", punduh: "Pak Hendi" },
  { id: "gebrong", slug: "gebrong", name: "Gebrong", punduh: "Bu Nining" },
  { id: "cilongkeang", slug: "cilongkeang", name: "Cilongkeang", punduh: "Yaya Rohana" },
  { id: "trowek", slug: "trowek", name: "Trowek", punduh: "Deni" },
  { id: "cipeusing", slug: "cipeusing", name: "Cipeusing", punduh: "Bu Risma" },
  { id: "cijontang", slug: "cijontang", name: "Cijontang", punduh: "Mak Edah" },
];

type Official = { id: string; slug: string; fullName: string; positionTitle: string; dusun: { name: string; slug: string } | null };
type Profile = { history: string | null; nameOrigin: string | null; vision: string | null; mission: string[]; areaHectares: number | null; officeAddress: string | null; populationTotal: number | null; householdsTotal: number | null; boundaries: string | null; latitude: number | null; longitude: number | null; officePhone: string | null; officialWhatsapp: string | null; officeHours: string | null; mapUrl: string | null };
type Gallery = { id: string; imagePath: string; altText: string; category: string | null; title: string; description: string | null };
type Potential = { id: string; imagePath: string | null; title: string; category: string | null; description: string | null };
type Business = { id: string; slug: string; businessName: string; category: string | null; photoPath: string | null; description: string | null; address: string | null; dusun: { name: string } | null; owner: { ownerName: string; publicationApproved: boolean } | null; contacts: { contactType: string; contactValue: string }[] };
type FarmerGroup = { id: string; slug: string; name: string; description: string | null; leaderName: string | null; dusun: { name: string } | null; contacts: { contactType: string; contactValue: string }[]; commodities: { commodity: { name: string; slug: string; status: string } }[] };
type Commodity = { id: string; category: string | null; name: string; description: string | null; productionInformation: string | null };

const farmerLeaders: [string, string, string][] = [
  ["Pak Misbah", "Palumbungan", "palumbungan"], ["Pak Ujang", "Trowek", "trowek"],
  ["Pak Itang", "Cilongkeang", "cilongkeang"], ["Ibu Edah", "Cijontang", "cijontang"],
  ["Pak Enjang", "Gebrong", "gebrong"], ["Pak Ana", "Cipeusing", "cipeusing"],
];

const officials: Official[] = [
  { id: "kepala-desa", slug: "asep-budi-wahyudin", fullName: "Asep Budi Wahyudin", positionTitle: "Kepala Desa", dusun: null },
  { id: "sekretaris-desa", slug: "dewi-sekretaris-desa", fullName: "Ibu Dewi", positionTitle: "Sekretaris Desa", dusun: null },
  ...farmerLeaders.map(([fullName, dusunName, slug]) => ({ id: `kt-${slug}`, slug: `ketua-kt-${slug}`, fullName, positionTitle: "Ketua Kelompok Tani", dusun: { name: dusunName, slug } })),
  ...dusuns.map((dusun) => ({ id: `punduh-${dusun.slug}`, slug: `punduh-${dusun.slug}`, fullName: dusun.punduh, positionTitle: "Punduh", dusun: { name: dusun.name, slug: dusun.slug } })),
];

export async function getPublishedDusuns() { return dusuns.map(({ slug, name, punduh }) => ({ slug, name: `Dusun ${name}`, punduh })); }
export async function getPublishedVillageLeader() { return { fullName: "Asep Budi Wahyudin", positionTitle: "Kepala Desa" }; }
export async function getPublishedVillageProfile(): Promise<Profile | null> { return null; }
export async function getPublishedNews(_limit?: number): Promise<{ slug: string; title: string; excerpt: string | null; publishedAt: Date }[]> { return []; }
export async function getPublishedNewsArticle(_slug: string): Promise<null> { return null; }
export async function getPublishedAnnouncements(_limit?: number): Promise<{ slug: string; title: string; summary: string | null; publishedAt: Date }[]> { return []; }
export async function getPublishedAnnouncement(_slug: string): Promise<null> { return null; }
export async function getPublishedPotentials(): Promise<Potential[]> { return []; }
export async function getPublishedServices(): Promise<never[]> { return []; }
export async function getPublishedGalleries(): Promise<Gallery[]> { return []; }
export async function getPublishedBusinesses(): Promise<Business[]> { return []; }
export async function getPublishedBusiness(_slug: string): Promise<Business | null> { return null; }
export async function getPublishedCommodities(): Promise<Commodity[]> { return []; }
export async function getPublishedFarmerGroups(): Promise<FarmerGroup[]> { return []; }
export async function getPublishedFarmerGroup(_slug: string): Promise<FarmerGroup | null> { return null; }
export async function getPublishedOfficials() { return officials; }
export async function getPublishedOfficial(slug: string) { return officials.find((official) => official.slug === slug) ?? null; }
export async function getPublishedDusun(slug: string) {
  const dusun = dusuns.find((item) => item.slug === slug);
  return dusun ? { ...dusun, headName: dusun.punduh, description: null, officials: [{ fullName: dusun.punduh }] } : null;
}
