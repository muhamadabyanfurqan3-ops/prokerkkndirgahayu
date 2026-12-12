import type { Metadata } from "next";
import { PageHeader } from "@/components/public/page-elements";
import { UmkmDirectory } from "@/components/public/umkm-directory";
import { getPublishedBusinesses } from "@/services/public-content";

export const metadata: Metadata = { title: "UMKM Desa", description: "Direktori UMKM Desa Dirgahayu." };
export default async function UmkmPage() {
  const records = await getPublishedBusinesses();
  const entries = records.map((business) => ({
    slug: business.slug,
    name: business.businessName,
    category: business.category ?? "Usaha lokal",
    dusun: business.dusun?.name ?? "",
    summary: business.description ?? "",
  }));
  return <>
    <PageHeader title="UMKM Desa" description="Direktori usaha dan produk lokal Desa Dirgahayu." breadcrumbs={[{ label: "UMKM" }]} />
    <div className="container-page py-10 sm:py-14">
      <UmkmDirectory entries={entries} />
    </div>
  </>;
}
