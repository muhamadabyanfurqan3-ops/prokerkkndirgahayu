import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading, EmptyState } from "@/components/public/page-elements";
import { getPublishedPotentials } from "@/services/public-content";

export const metadata: Metadata = { title: "Pertanian", description: "Informasi pertanian dan potensi kelompok tani Desa Dirgahayu." };
export default async function PertanianPage() {
  const potentials = await getPublishedPotentials();
  return (
    <>
      <PageHeader title="Pertanian Desa" description="Informasi tentang kegiatan pertanian, kelompok tani, dan komoditas Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian" }]} />
      <div className="container-page py-10 sm:py-14">
        <section className="mb-10"><SectionHeading eyebrow="Potensi desa" title="Pertanian dan potensi desa" />
          {potentials.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{potentials.map((item) => <li key={item.id} className="rounded-xl border border-border bg-surface p-5"><p className="text-xs font-semibold uppercase tracking-wide text-secondary">{item.category}</p><h2 className="font-heading mt-2 text-lg font-semibold text-ink">{item.title}</h2>{item.description && <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>}</li>)}</ul> : <EmptyState title="Informasi pertanian belum tersedia" description="Gambaran pertanian akan dimuat setelah dikonfirmasi bersama pihak desa dan kelompok terkait." />}
        </section>
        <SectionHeading eyebrow="Direktori" title="Kelompok & komoditas" />
        <div className="grid gap-4 sm:grid-cols-2">
          <LinkCard eyebrow="Kelompok tani" title="Kelompok Tani" description="Daftar kelompok, dusun, dan informasi pengurus yang sudah diverifikasi." href="/pertanian/kelompok-tani" />
          <LinkCard eyebrow="Hasil pertanian" title="Komoditas" description="Informasi komoditas tanpa perkiraan data produksi yang belum terverifikasi." href="/pertanian/komoditas" />
        </div>
      </div>
    </>
  );
}
