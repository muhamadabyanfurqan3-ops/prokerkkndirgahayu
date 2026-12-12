import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Sejarah Desa", description: "Sejarah Desa Dirgahayu." };
export default async function SejarahPage() {
  const profile = await getPublishedVillageProfile();
  const history = [profile?.history, profile?.nameOrigin].filter(Boolean);
  return <><PageHeader title="Sejarah Desa" description="Sejarah dan asal-usul Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Sejarah" }]} /><div className="container-page py-10 sm:py-14">{history.length ? <div className="max-w-3xl space-y-5 text-base leading-8 text-ink">{history.map((part, index) => <p key={index}>{part}</p>)}</div> : <EmptyState title="Sejarah desa belum tersedia" description="Kisah sejarah dan asal-usul nama Desa Dirgahayu akan dimuat setelah diverifikasi dari sumber desa." />}</div></>;
}
