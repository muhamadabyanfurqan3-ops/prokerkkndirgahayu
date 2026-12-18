import type { Metadata } from "next";
import { PageHeader, SectionHeading } from "@/components/public/page-elements";
import { PunduhDirectory, VillageLeaderCard } from "@/components/public/village-leadership";
import { getPublishedOfficials, getPublishedVillageLeader } from "@/services/public-content";

export const metadata: Metadata = { title: "Pemerintahan Desa", description: "Susunan Pemerintahan Desa Dirgahayu." };
export default async function PemerintahanPage() {
  const [leader, officials] = await Promise.all([getPublishedVillageLeader(), getPublishedOfficials()]);
  const apparatus = officials.filter((official) => official.positionTitle === "Sekretaris Desa");
  return <>
    <PageHeader title="Pemerintahan Desa" description="Informasi kepala desa dan punduh di Desa Dirgahayu." breadcrumbs={[{ label: "Pemerintahan" }]} />
    <div className="container-page space-y-10 py-10 sm:space-y-12 sm:py-14">
      <section>
        <SectionHeading eyebrow="Pimpinan desa" title="Kepala Desa" />
        <div className="max-w-xl"><VillageLeaderCard leader={leader} /></div>
      </section>
      {apparatus.length > 0 && <section>
        <SectionHeading eyebrow="Aparatur desa" title="Perangkat Desa" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {apparatus.map((official) => <li key={official.id} className="rounded-xl border border-border bg-surface p-5">
            <p className="text-xs font-semibold text-secondary">{official.positionTitle}</p>
            <h2 className="font-heading mt-1 text-lg font-semibold text-ink">{official.fullName}</h2>
          </li>)}
        </ul>
      </section>}
      <section>
        <SectionHeading eyebrow="Pemerintahan wilayah" title="Punduh per dusun" description="Nama punduh ditampilkan sebagaimana informasi yang diberikan." />
        <PunduhDirectory />
      </section>
    </div>
  </>;
}
