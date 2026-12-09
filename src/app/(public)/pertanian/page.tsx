import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading, EmptyState } from "@/components/public/page-elements";

export const metadata: Metadata = { title: "Pertanian", description: "Informasi pertanian dan potensi kelompok tani Desa Dirgahayu." };
export default function PertanianPage() {
  return (
    <>
      <PageHeader title="Pertanian Desa" description="Informasi tentang kegiatan pertanian, kelompok tani, dan komoditas Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian" }]} />
      <div className="container-page py-10 sm:py-14">
        <section className="mb-10"><SectionHeading eyebrow="Gambaran umum" title="Pertanian dan potensi desa" /><EmptyState title="Informasi pertanian belum tersedia" description="Gambaran pertanian akan dimuat setelah dikonfirmasi bersama pihak desa dan kelompok terkait." /></section>
        <SectionHeading eyebrow="Direktori" title="Kelompok & komoditas" />
        <div className="grid gap-4 sm:grid-cols-2">
          <LinkCard eyebrow="Kelompok tani" title="Kelompok Tani" description="Daftar kelompok, dusun, dan informasi pengurus yang sudah diverifikasi." href="/pertanian/kelompok-tani" />
          <LinkCard eyebrow="Hasil pertanian" title="Komoditas" description="Informasi komoditas tanpa perkiraan data produksi yang belum terverifikasi." href="/pertanian/komoditas" />
        </div>
      </div>
    </>
  );
}
