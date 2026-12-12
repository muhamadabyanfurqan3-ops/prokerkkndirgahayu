import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Demografi", description: "Informasi demografi Desa Dirgahayu." };
export default async function DemografiPage() {
  const profile = await getPublishedVillageProfile();
  const data = [
    { label: "Jumlah penduduk", value: profile?.populationTotal },
    { label: "Jumlah rumah tangga", value: profile?.householdsTotal },
  ].filter((item): item is { label: string; value: number } => typeof item.value === "number");
  return <><PageHeader title="Demografi Desa" description="Ringkasan informasi kependudukan Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Demografi" }]} /><div className="container-page py-10 sm:py-14">
    {data.length ? <dl className="grid max-w-3xl gap-4 sm:grid-cols-2">{data.map(({ label, value }) => <div key={label} className="rounded-xl border border-border bg-surface p-5"><dt className="text-sm text-muted">{label}</dt><dd className="font-heading mt-2 text-3xl font-semibold tabular-nums text-primary">{new Intl.NumberFormat("id-ID").format(value)}</dd></div>)}</dl> : <EmptyState title="Data demografi belum tersedia" description="Ringkasan demografi agregat akan ditampilkan setelah diverifikasi. Data pribadi penduduk tidak ditampilkan di website publik." />}
  </div></>;
}
