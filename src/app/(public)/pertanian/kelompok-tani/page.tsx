import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedFarmerGroups, getPublishedOfficials } from "@/services/public-content";

export const metadata: Metadata = { title: "Kelompok Tani", description: "Direktori kelompok tani Desa Dirgahayu." };
export default async function KelompokTaniPage() {
  const [groups, officials] = await Promise.all([getPublishedFarmerGroups(), getPublishedOfficials()]);
  const groupLeaders = officials.filter((official) => official.positionTitle === "Ketua Kelompok Tani" && official.dusun);
  return <>
    <PageHeader title="Kelompok Tani" description="Direktori kelompok tani dan informasi pertanian Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian", href: "/pertanian" }, { label: "Kelompok Tani" }]} />
    <div className="container-page py-10 sm:py-14">
      {groupLeaders.length > 0 && <section className="mb-10">
        <h2 className="font-heading mb-5 text-2xl font-semibold text-ink">Ketua Kelompok Tani per Dusun</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{groupLeaders.map((official) => <li key={official.id} className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-semibold text-secondary">Dusun {official.dusun?.name}</p>
          <h3 className="font-heading mt-2 text-lg font-semibold text-ink">{official.fullName}</h3>
          <p className="mt-1 text-sm text-muted">Ketua Kelompok Tani</p>
        </li>)}</ul>
      </section>}
      {groups.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{groups.map((group) => <li key={group.id} className="rounded-xl border border-border bg-surface p-5"><h2 className="font-heading text-lg font-semibold text-ink">{group.name}</h2>{group.dusun && <p className="mt-1 text-sm text-muted">Dusun {group.dusun.name}</p>}{group.leaderName && <p className="mt-2 text-sm text-muted">Ketua: {group.leaderName}</p>}<Link href={`/pertanian/kelompok-tani/${group.slug}`} className="mt-4 inline-flex min-h-9 items-center rounded-md px-2 text-sm font-semibold text-primary hover:bg-white">Informasi kelompok</Link></li>)}</ul> : <EmptyState title="Daftar kelompok tani belum tersedia" description="Nama kelompok, dusun, pengurus, komoditas, dan kontak yang disetujui akan ditampilkan setelah data diverifikasi." />}
    </div>
  </>;
}
