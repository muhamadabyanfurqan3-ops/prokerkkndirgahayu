import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/public/page-elements";
import { getPublishedFarmerGroup } from "@/services/public-content";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = await getPublishedFarmerGroup(slug);
  return { title: group?.name ?? "Kelompok Tani", description: group?.description ?? "Informasi kelompok tani Desa Dirgahayu." };
}

export default async function FarmerGroupDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const group = await getPublishedFarmerGroup(slug);
  if (!group) notFound();
  const commodities = group.commodities.filter(({ commodity }) => commodity.status === "published");
  return <>
    <PageHeader title={group.name} description={group.description ?? "Informasi kelompok tani Desa Dirgahayu."} breadcrumbs={[{ label: "Pertanian", href: "/pertanian" }, { label: "Kelompok Tani", href: "/pertanian/kelompok-tani" }, { label: group.name }]} />
    <article className="container-page py-10 sm:py-14"><div className="max-w-3xl space-y-5">
      {group.dusun && <p className="text-sm text-muted">Wilayah: Dusun {group.dusun.name}</p>}
      {group.leaderName && <p className="text-sm text-muted">Ketua: {group.leaderName}</p>}
      {commodities.length > 0 && <section><h2 className="font-heading text-lg font-semibold text-ink">Komoditas</h2><ul className="mt-2 list-inside list-disc text-sm text-muted">{commodities.map(({ commodity }) => <li key={commodity.slug}>{commodity.name}</li>)}</ul></section>}
      {group.contacts.length > 0 && <section><h2 className="font-heading text-lg font-semibold text-ink">Kontak yang disetujui untuk publikasi</h2><ul className="mt-2 text-sm text-muted">{group.contacts.map((contact) => <li key={contact.contactType}>{contact.contactType === "whatsapp" ? "WhatsApp" : "Telepon"}: {contact.contactValue}</li>)}</ul></section>}
    </div></article>
  </>;
}
