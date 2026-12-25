import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sprout, Store, Users } from "lucide-react";
import { PageHeader, SectionHeading, EmptyState } from "@/components/public/page-elements";
import { getPublishedAgricultureGallery, getPublishedDusuns, getPublishedOfficials, getPublishedPotentials } from "@/services/public-content";

export const metadata: Metadata = { title: "Potensi Desa", description: "Informasi pertanian dan potensi kelompok tani Desa Dirgahayu." };
export default async function PertanianPage() {
  const [potentials, dusuns, officials, gallery] = await Promise.all([
    getPublishedPotentials(),
    getPublishedDusuns(),
    getPublishedOfficials(),
    getPublishedAgricultureGallery(),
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
          <SectionHeading eyebrow="Hasil bumi" title="Hasil tani unggulan per dusun" description="Komoditas yang sudah diinformasikan untuk tiap wilayah. Data dusun lain bisa ditambahkan saat tersedia." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{dusuns.map((dusun) => <article key={dusun.slug} className="rounded-2xl border border-border bg-surface p-5 sm:p-6"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-sage text-primary"><Sprout size={19} aria-hidden="true" /></span><h3 className="font-heading text-base font-semibold text-ink">{dusun.name}</h3></div>{dusun.featuredCrops.length ? <div className="mt-4 flex flex-wrap gap-2">{dusun.featuredCrops.map((crop) => <span key={crop} className="rounded-full bg-sage px-3 py-1.5 text-xs font-medium text-primary">{crop}</span>)}</div> : <p className="mt-4 text-sm text-muted">Hasil tani unggulan akan ditambahkan setelah informasinya tersedia.</p>}</article>)}</div>
          {potentials.length > 0 && <p className="mt-5 text-sm text-muted">Potensi hasil bumi desa: {potentials.map((item) => item.title).join(", ")}.</p>}
        </section>

        <section className="mb-16">
          <SectionHeading eyebrow="Dokumentasi" title="Galeri pertanian dan kelompok tani" description="Foto kegiatan, hasil panen, serta aktivitas kelompok tani Desa Dirgahayu." />
          {gallery.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{gallery.map((photo) => <figure key={photo.id} tabIndex={0} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#dce5d8] outline-none focus-visible:ring-4 focus-visible:ring-accent"><Image src={photo.imagePath} alt={photo.altText} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#10291e]/90 via-[#10291e]/15 to-transparent opacity-75 transition-opacity group-hover:opacity-100 group-focus:opacity-100" /><figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100"><span className="mb-2 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">Dusun {photo.dusun}</span><p className="text-sm font-semibold leading-6">{photo.caption}</p></figcaption></figure>)}</div> : <EmptyState title="Foto potensi desa belum ditambahkan" description="Galeri siap menampilkan foto pertanian dan kegiatan kelompok tani setelah dokumentasinya tersedia." icon="question" />}
        </section>

        <section className="flex flex-col gap-5 rounded-3xl bg-[#153f2d] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d8e6d1]"><Store size={20} aria-hidden="true" /></span><div><h2 className="font-heading text-xl font-semibold">Usaha warga</h2><p className="mt-1 text-sm text-white/75">Jelajahi direktori UMKM Desa Dirgahayu.</p></div></div>
          <Link href="/umkm" className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-[#e0bd61] px-5 text-sm font-bold text-[#153f2d] transition-colors hover:bg-[#f0d47e]">Lihat UMKM <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>
    </>
  );
}
