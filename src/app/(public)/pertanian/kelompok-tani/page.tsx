import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedFarmerGroups } from "@/services/public-content";

export const metadata: Metadata = { title: "Kelompok Tani", description: "Direktori kelompok tani Desa Dirgahayu." };
export default async function KelompokTaniPage() {
  const groups = await getPublishedFarmerGroups();
  return <>
    <PageHeader title="Kelompok Tani" description="Direktori kelompok tani dan informasi pertanian Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian", href: "/pertanian" }, { label: "Kelompok Tani" }]} />
    <div className="container-page py-10 sm:py-14">
      {groups.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{groups.map((group) => <li key={group.id} className="rounded-xl border border-border bg-surface p-5"><h2 className="font-heading text-lg font-semibold text-ink">{group.name}</h2>{group.dusun && <p className="mt-1 text-sm text-muted">Dusun {group.dusun.name}</p>}{group.leaderName && <p className="mt-2 text-sm text-muted">Ketua: {group.leaderName}</p>}<Link href={`/pertanian/kelompok-tani/${group.slug}`} className="mt-4 inline-flex min-h-9 items-center rounded-md px-2 text-sm font-semibold text-primary hover:bg-white">Informasi kelompok</Link></li>)}</ul> : <EmptyState title="Daftar kelompok tani belum tersedia" description="Nama kelompok, dusun, pengurus, komoditas, dan kontak yang disetujui akan ditampilkan setelah data diverifikasi." />}
    </div>
  </>;
}
