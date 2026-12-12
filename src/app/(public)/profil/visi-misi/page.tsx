import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Visi & Misi", description: "Visi dan misi Pemerintah Desa Dirgahayu." };
export default async function VisiMisiPage() {
  const profile = await getPublishedVillageProfile();
  return <><PageHeader title="Visi & Misi" description="Arah dan komitmen pembangunan Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Visi & Misi" }]} /><div className="container-page space-y-6 py-10 sm:py-14">
    {profile?.vision && <section className="rounded-xl border border-border bg-surface p-5 sm:p-6"><h2 className="font-heading text-xl font-semibold text-ink">Visi</h2><p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted">{profile.vision}</p></section>}
    {profile?.mission.length ? <section className="rounded-xl border border-border bg-surface p-5 sm:p-6"><h2 className="font-heading text-xl font-semibold text-ink">Misi</h2><ol className="mt-3 list-inside list-decimal space-y-2 text-sm leading-7 text-muted">{profile.mission.map((item) => <li key={item}>{item}</li>)}</ol></section> : null}
    {!profile?.vision && !profile?.mission.length && <EmptyState title="Visi dan misi belum tersedia" description="Pernyataan visi dan misi akan ditampilkan sesuai dokumen resmi pemerintah desa." />}
  </div></>;
}
