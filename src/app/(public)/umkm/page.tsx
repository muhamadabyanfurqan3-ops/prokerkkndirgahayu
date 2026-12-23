import type { Metadata } from "next";
import { PageHeader } from "@/components/public/page-elements";
import { UmkmDirectory } from "@/components/public/umkm-directory";
import { getPublishedBusinesses } from "@/services/public-content";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "UMKM Desa", description: "Direktori UMKM Desa Dirgahayu." };
export default async function UmkmPage() {
  const [records, profile] = await Promise.all([getPublishedBusinesses(), getPublishedVillageProfile()]);
  const entries = records.map((business) => ({
    slug: business.slug,
    name: business.businessName,
    category: business.category ?? "Usaha lokal",
    dusun: business.dusun?.name ?? "",
    summary: business.description ?? "",
  }));
  return <>
    <PageHeader title="UMKM Desa" description="Direktori usaha dan produk lokal Desa Dirgahayu." breadcrumbs={[{ label: "UMKM" }]} />
    <div className="container-page py-12 sm:py-16">
      {profile && <section className="mb-8"><h2 className="font-heading mb-4 text-xl font-semibold text-ink">Jenis usaha di desa</h2><p className="mb-4 max-w-3xl text-sm leading-6 text-muted">Data profil desa mencatat beberapa jenis tempat usaha berikut. Direktori usaha per pemilik akan ditampilkan setelah datanya dihimpun.</p><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{profile.businessCounts.map((item) => <li className="rounded-xl border border-border bg-surface p-4" key={item.name}><p className="text-sm text-muted">{item.name}</p><p className="mt-2 text-2xl font-semibold text-primary">{item.count}</p></li>)}</ul></section>}
      <UmkmDirectory entries={entries} />
    </div>
  </>;
}
