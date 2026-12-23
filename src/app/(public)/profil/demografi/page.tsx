import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Demografi", description: "Informasi demografi Desa Dirgahayu." };
export default async function DemografiPage() {
  const profile = await getPublishedVillageProfile();
  return <><PageHeader title="Demografi Desa" description="Ringkasan informasi kependudukan Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Demografi" }]} /><div className="container-page py-10 sm:py-14">
    {profile && <div className="space-y-8">
      <section><p className="mb-4 text-sm text-muted">Data profil desa per {profile.populationDate}.</p><dl className="grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[{ label: "Jumlah penduduk", value: profile.populationTotal }, { label: "Laki-laki", value: profile.populationMale }, { label: "Perempuan", value: profile.populationFemale }, { label: "Kepala keluarga", value: profile.householdsTotal }].map(({ label, value }) => <div key={label} className="rounded-xl border border-border bg-surface p-5"><dt className="text-sm text-muted">{label}</dt><dd className="font-heading mt-2 text-3xl font-semibold tabular-nums text-primary">{new Intl.NumberFormat("id-ID").format(value ?? 0)}</dd></div>)}
      </dl></section>
      <section><h2 className="font-heading mb-4 text-xl font-semibold text-ink">Penduduk berdasarkan pendidikan</h2><div className="overflow-x-auto rounded-xl border border-border bg-surface"><table className="w-full min-w-[420px] text-left text-sm"><thead className="bg-sage text-ink"><tr><th className="px-4 py-3">Jenjang pendidikan</th><th className="px-4 py-3 text-right">Jumlah</th></tr></thead><tbody>{profile.educationCounts.map((item) => <tr className="border-t border-border" key={item.name}><td className="px-4 py-3">{item.name}</td><td className="px-4 py-3 text-right tabular-nums">{new Intl.NumberFormat("id-ID").format(item.count)}</td></tr>)}</tbody></table></div></section>
      <section><h2 className="font-heading mb-4 text-xl font-semibold text-ink">Mata pencaharian</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{profile.occupationCounts.map((item) => <div className="rounded-xl border border-border bg-surface p-4" key={item.name}><p className="text-sm text-muted">{item.name}</p><p className="mt-2 text-2xl font-semibold tabular-nums text-primary">{new Intl.NumberFormat("id-ID").format(item.count)}</p></div>)}</div></section>
    </div>}
  </div></>;
}
