export const villageLeader = {
  title: "Kepala Desa",
  name: "Asep Budi Wahyudin",
} as const;

export const dusuns = [
  { slug: "palumbungan", name: "Dusun Palumbungan", punduh: "Pak Hendi" },
  { slug: "gebrong", name: "Dusun Gebrong", punduh: "Bu Nining" },
  { slug: "cilongkeang", name: "Dusun Cilongkeang", punduh: "Yaya Rohana" },
  { slug: "trowek", name: "Dusun Trowek", punduh: "Deny" },
  { slug: "cipeusing", name: "Dusun Cipeusing", punduh: "Risma" },
  { slug: "cijontang", name: "Dusun Cijontang", punduh: "Mak Edah" },
] as const;

export type Dusun = (typeof dusuns)[number];

export function getDusunBySlug(slug: string): Dusun | undefined {
  return dusuns.find((dusun) => dusun.slug === slug);
}
