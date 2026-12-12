import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/public/page-elements";
import { getPublishedAnnouncement } from "@/services/public-content";
import { getPublicMediaUrl } from "@/lib/media-url";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedAnnouncement(slug);
  return { title: item?.title ?? "Pengumuman", description: item?.summary ?? "Pengumuman Desa Dirgahayu." };
}

export default async function PengumumanDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPublishedAnnouncement(slug);
  if (!item) notFound();
  return <>
    <PageHeader title={item.title} description={item.summary ?? "Pengumuman Desa Dirgahayu."} breadcrumbs={[{ label: "Pengumuman", href: "/pengumuman" }, { label: item.title }]} />
    <article className="container-page py-10 sm:py-14">
      <time dateTime={item.publishedAt?.toISOString()} className="text-sm font-medium text-secondary">{item.publishedAt ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(item.publishedAt) : ""}</time>
      <div className="mt-5 max-w-3xl whitespace-pre-line text-base leading-8 text-ink">{item.content}</div>
      {item.attachmentPath && <a href={getPublicMediaUrl(item.attachmentPath)} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 text-sm font-semibold text-primary hover:bg-white">Lihat dokumen lampiran (PDF)</a>}
    </article>
  </>;
}
