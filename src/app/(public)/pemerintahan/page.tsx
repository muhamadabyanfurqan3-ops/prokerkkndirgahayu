import type { Metadata } from "next";
import { PageHeader, SectionHeading, EmptyState } from "@/components/public/page-elements";
import { PunduhDirectory, VillageLeaderCard } from "@/components/public/village-leadership";
import { getPublishedVillageLeader } from "@/services/public-content";

export const metadata: Metadata = { title: "Pemerintahan Desa", description: "Susunan Pemerintahan Desa Dirgahayu." };
export default async function PemerintahanPage() {
  const leader = await getPublishedVillageLeader();
  return <>
    <PageHeader title="Pemerintahan Desa" description="Informasi kepala desa dan punduh di Desa Dirgahayu." breadcrumbs={[{ label: "Pemerintahan" }]} />
    <div className="container-page space-y-10 py-10 sm:space-y-12 sm:py-14">
      <section>
        <SectionHeading eyebrow="Pimpinan desa" title="Kepala Desa" />
        <div className="max-w-xl"><VillageLeaderCard leader={leader} /></div>
      </section>
      <section>
        <SectionHeading eyebrow="Pemerintahan wilayah" title="Punduh per dusun" description="Nama punduh ditampilkan sebagaimana informasi yang diberikan." />
        <PunduhDirectory />
      </section>
      <section className="mx-auto max-w-4xl">
        <EmptyState title="Susunan perangkat lainnya belum tersedia" description="Informasi jabatan, nama, foto, dan uraian tugas perangkat desa lainnya akan ditambahkan setelah dikonfirmasi." />
      </section>
    </div>
  </>;
}
