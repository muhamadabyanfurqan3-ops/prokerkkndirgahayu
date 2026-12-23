import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading, EmptyState } from "@/components/public/page-elements";
import { getPublishedPotentials } from "@/services/public-content";

export const metadata: Metadata = { title: "Potensi Desa", description: "Informasi pertanian dan potensi kelompok tani Desa Dirgahayu." };
export default async function PertanianPage() {
  const potentials = await getPublishedPotentials();
  return (
    <>
      <PageHeader title="Potensi Desa Dirgahayu" description="Informasi tentang kegiatan pertanian, kelompok tani, dan komoditas Desa Dirgahayu." breadcrumbs={[{ label: "Potensi Desa" }]} />
      <div className="container-page py-12 sm:py-16">
        <section className="mb-10"><SectionHeading eyebrow="Potensi desa" title="Pertanian dan potensi desa" />
          {potentials.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{potentials.map((item) => <li key={item.id} className="rounded-2xl border border-[#dce5dc] bg-white p-6 shadow-[0_8px_30px_rgba(21,63,45,0.05)]"><p className="text-xs font-semibold uppercase tracking-wide text-secondary">{item.category}</p><h2 className="font-heading mt-2 text-lg font-semibold text-ink">{item.title}</h2>{item.description && <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>}</li>)}</ul> : <EmptyState title="Informasi pertanian belum tersedia" description="Gambaran pertanian akan dimuat setelah dikonfirmasi bersama pihak desa dan kelompok terkait." />}
        </section>
        <SectionHeading eyebrow="Jelajahi potensi" title="Dari hasil bumi hingga usaha warga" description="Kenali kegiatan pertanian, kelompok tani, komoditas, dan usaha lokal yang menjadi bagian dari kehidupan ekonomi desa." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <LinkCard eyebrow="Pertanian" title="Kelompok Tani" description="Kenali kelompok tani dan informasi pengurus yang telah diverifikasi." href="/pertanian/kelompok-tani" />
          <LinkCard eyebrow="Hasil bumi" title="Komoditas Pertanian" description="Jelajahi komoditas dan informasi hasil pertanian Desa Dirgahayu." href="/pertanian/komoditas" />
          <LinkCard eyebrow="Ekonomi warga" title="UMKM Desa" description="Temukan usaha dan produk lokal yang dikembangkan masyarakat." href="/umkm" />
        </div>
      </div>
    </>
  );
}
