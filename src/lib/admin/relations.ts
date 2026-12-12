import "server-only";

import type { AdminModule } from "@/lib/admin/modules";
import { prisma } from "@/lib/prisma";

export async function getRelatedOptions(module: AdminModule) {
  const options: Record<string, { label: string; value: string }[]> = {};
  if (["pemerintahan", "kelompok-tani", "kontak-kelompok-tani", "kelompok-komoditas", "umkm"].includes(module)) {
    const rows = await prisma.dusun.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });
    options.dusun_id = rows.map((dusun) => ({ label: dusun.name, value: dusun.id }));
  }
  if (["kontak-kelompok-tani", "kelompok-komoditas"].includes(module)) {
    const rows = await prisma.farmerGroup.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });
    options.farmer_group_id = rows.map((group) => ({ label: group.name, value: group.id }));
  }
  if (module === "kelompok-komoditas") {
    const rows = await prisma.commodity.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });
    options.commodity_id = rows.map((commodity) => ({ label: commodity.name, value: commodity.id }));
  }
  if (module === "pemilik-umkm" || module === "kontak-umkm") {
    const rows = await prisma.umkm.findMany({ select: { id: true, businessName: true }, orderBy: { businessName: "asc" } });
    options.umkm_id = rows.map((business) => ({ label: business.businessName, value: business.id }));
  }
  if (["berita", "kategori-berita"].includes(module)) {
    const rows = await prisma.newsCategory.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });
    options.category_id = rows.map((category) => ({ label: category.name, value: category.id }));
  }
  return options;
}
