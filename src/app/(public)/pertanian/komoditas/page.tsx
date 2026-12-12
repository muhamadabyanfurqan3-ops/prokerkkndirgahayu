import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedCommodities } from "@/services/public-content";

export const metadata: Metadata = { title: "Komoditas Pertanian", description: "Informasi komoditas pertanian Desa Dirgahayu." };
export default async function KomoditasPage() {
  const commodities = await getPublishedCommodities();
  return <>
    <PageHeader title="Komoditas Pertanian" description="Informasi hasil pertanian dan komoditas di Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian", href: "/pertanian" }, { label: "Komoditas" }]} />
    <div className="container-page py-10 sm:py-14">{commodities.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{commodities.map((item) => <li key={item.id} className="rounded-xl border border-border bg-surface p-5"><p className="text-xs font-semibold uppercase tracking-wide text-secondary">{item.category ?? "Komoditas"}</p><h2 className="font-heading mt-2 text-lg font-semibold text-ink">{item.name}</h2>{item.description && <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>}{item.productionInformation && <p className="mt-3 text-sm leading-6 text-muted">{item.productionInformation}</p>}</li>)}</ul> : <EmptyState title="Informasi komoditas belum tersedia" description="Jenis komoditas dan keterangan pendukung akan diterbitkan setelah dikonfirmasi. Data produksi hanya ditampilkan jika telah diverifikasi." />}</div>
  </>;
}
