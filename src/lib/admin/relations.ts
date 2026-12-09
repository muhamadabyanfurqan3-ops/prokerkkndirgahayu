import "server-only";

import type { AdminModule } from "@/lib/admin/modules";
import { createClient } from "@/lib/supabase/server";

export async function getRelatedOptions(module: AdminModule) {
  const options: Record<string, { label: string; value: string }[]> = {};
  if (["pemerintahan", "kelompok-tani", "kontak-kelompok-tani", "kelompok-komoditas", "umkm"].includes(module)) {
    const client = await createClient();
    const { data } = await client.from("dusuns").select("id, name").order("name");
    options.dusun_id = (data ?? []).map((dusun) => ({ label: dusun.name, value: dusun.id }));
  }
  if (["kontak-kelompok-tani", "kelompok-komoditas"].includes(module)) {
    const client = await createClient();
    const { data } = await client.from("farmer_groups").select("id, name").order("name");
    options.farmer_group_id = (data ?? []).map((group) => ({ label: group.name, value: group.id }));
  }
  if (module === "kelompok-komoditas") {
    const client = await createClient();
    const { data } = await client.from("commodities").select("id, name").order("name");
    options.commodity_id = (data ?? []).map((commodity) => ({ label: commodity.name, value: commodity.id }));
  }
  if (module === "pemilik-umkm" || module === "kontak-umkm") {
    const client = await createClient();
    const { data } = await client.from("umkm").select("id, business_name").order("business_name");
    options.umkm_id = (data ?? []).map((business) => ({ label: business.business_name, value: business.id }));
  }
  if (["berita", "kategori-berita"].includes(module)) {
    const client = await createClient();
    const { data } = await client.from("news_categories").select("id, name").order("name");
    options.category_id = (data ?? []).map((category) => ({ label: category.name, value: category.id }));
  }
  return options;
}
