import type { Metadata } from "next";
import { Sprout, Users } from "lucide-react";
import { PageHeader, SectionHeading, EmptyState } from "@/components/public/page-elements";
import { HomeGalleryCarousel } from "@/components/public/home-gallery-carousel";
import { getPublishedDusuns, getPublishedOfficials, getPublishedPotentials } from "@/services/public-content";

export const metadata: Metadata = { title: "Potensi Desa", description: "Informasi pertanian dan potensi kelompok tani Desa Dirgahayu." };
export default async function PertanianPage() {
  const [potentials, dusuns, officials] = await Promise.all([
    getPublishedPotentials(),
    getPublishedDusuns(),
    getPublishedOfficials(),
  ]);
  const groupLeaders = officials.filter((official) => official.positionTitle === "Ketua Kelompok Tani" && official.dusun);
  return (
    <>
      <PageHeader title="Potensi Desa Dirgahayu" description="Informasi tentang kegiatan pertanian, kelompok tani, dan komoditas Desa Dirgahayu." breadcrumbs={[{ label: "Potensi Desa" }]} />
      <div className="container-page py-12 sm:py-16">
        <section className="mb-16">
          <SectionHeading eyebrow="Kelompok tani" title="Penggerak pertanian dusun" description="Ketua kelompok tani yang telah diinformasikan untuk setiap dusun." />
          {groupLeaders.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{groupLeaders.map((official) => <li key={official.id} className="rounded-2xl border border-border bg-surface p-5 sm:p-6"><span className="flex size-11 items-center justify-center rounded-xl bg-sage text-primary"><Users size={20} aria-hidden="true" /></span><p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">{official.dusun?.name}</p><h3 className="font-heading mt-1 text-lg font-semibold text-ink">{official.fullName}</h3><p className="mt-1 text-sm text-muted">Ketua Kelompok Tani</p></li>)}</ul> : <EmptyState title="Informasi kelompok tani belum tersedia" description="Data kelompok dan pengurus akan ditambahkan setelah dikonfirmasi." />}
        </section>

        <section className="mb-16">
          <SectionHeading eyebrow="Dokumentasi" title="Galeri pertanian dan kelompok tani" description="Dokumentasi Kelompok KKN 76 dengan ketua kelompok tani." />
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]" aria-label="Tempat foto galeri pertanian dan kelompok tani">
            {[1, 2, 3, 4].map((slot) => (
              <div key={slot} className="flex aspect-[16/10] min-w-[72%] snap-start flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#b8c9b9] bg-[#e8ede4] px-5 text-center text-[#718076] sm:min-w-[calc(40%-0.6rem)] lg:min-w-[calc(25%-0.75rem)]">
                <span className="flex size-11 items-center justify-center rounded-full border border-[#b8c9b9] text-sm font-semibold text-[#54775b]">{String(slot).padStart(2, "0")}</span>
                <p className="text-sm font-medium">Tempat foto dokumentasi</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#718076]">Ruang galeri sudah disiapkan. Foto dan keterangan dapat ditambahkan setelah dokumentasi tersedia.</p>
        </section>

        <section className="mb-16">
          <SectionHeading eyebrow="Hasil bumi" title="Hasil tani unggulan per dusun" description="Komoditas yang sudah diinformasikan untuk tiap wilayah. Data dusun lain bisa ditambahkan saat tersedia." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{dusuns.map((dusun) => <article key={dusun.slug} className="rounded-2xl border border-border bg-surface p-5 sm:p-6"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-sage text-primary"><Sprout size={19} aria-hidden="true" /></span><h3 className="font-heading text-base font-semibold text-ink">{dusun.name}</h3></div>{dusun.featuredCrops.length ? <div className="mt-4 flex flex-wrap gap-2">{dusun.featuredCrops.map((crop) => <span key={crop} className="rounded-full bg-sage px-3 py-1.5 text-xs font-medium text-primary">{crop}</span>)}</div> : <p className="mt-4 text-sm text-muted">Hasil tani unggulan akan ditambahkan setelah informasinya tersedia.</p>}</article>)}</div>
          {potentials.length > 0 && <p className="mt-5 text-sm text-muted">Potensi hasil bumi desa: {potentials.map((item) => item.title).join(", ")}.</p>}
        </section>

      </div>
    </>
  );
}
