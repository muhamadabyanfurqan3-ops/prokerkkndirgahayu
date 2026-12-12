import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedAnnouncements } from "@/services/public-content";

export const metadata: Metadata = { title: "Pengumuman", description: "Pengumuman resmi Desa Dirgahayu." };

export default async function PengumumanPage() {
  const announcements = await getPublishedAnnouncements();
  return <>
    <PageHeader title="Pengumuman Desa" description="Informasi dan pengumuman yang telah diterbitkan pemerintah desa." breadcrumbs={[{ label: "Informasi", href: "/berita" }, { label: "Pengumuman" }]} />
    <div className="container-page py-10 sm:py-14">
      {announcements.length ? <ul className="space-y-4">{announcements.map((item) => <li key={item.slug} className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <time dateTime={item.publishedAt?.toISOString()} className="text-xs font-semibold text-secondary">{item.publishedAt ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(item.publishedAt) : ""}</time>
        <h2 className="font-heading mt-2 text-xl font-semibold text-ink">{item.title}</h2>
        {item.summary && <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>}
        <Link href={`/pengumuman/${item.slug}`} className="mt-4 inline-flex min-h-9 items-center rounded-md px-2 text-sm font-semibold text-primary hover:bg-white">Baca pengumuman</Link>
      </li>)}</ul> : <EmptyState title="Belum ada pengumuman yang diterbitkan" description="Pengumuman resmi akan ditampilkan setelah melalui pemeriksaan dan persetujuan publikasi." />}
    </div>
  </>;
}
