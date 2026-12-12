import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedNews } from "@/services/public-content";

export const metadata: Metadata = { title: "Berita & Informasi", description: "Berita, pengumuman, dan informasi Desa Dirgahayu." };
export default async function BeritaPage() {
  const news = await getPublishedNews();
  return <>
    <PageHeader title="Berita & Informasi" description="Berita desa, pengumuman, dan informasi kegiatan untuk masyarakat." breadcrumbs={[{ label: "Berita & Informasi" }]} />
    <div className="container-page py-10 sm:py-14">
      {news.length ? <div className="grid gap-4 md:grid-cols-2">{news.map((item) => <article key={item.slug} className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <time dateTime={item.publishedAt?.toISOString()} className="text-xs font-semibold text-secondary">{item.publishedAt ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(item.publishedAt) : ""}</time>
        <h2 className="font-heading mt-3 text-xl font-semibold text-ink">{item.title}</h2>
        {item.excerpt && <p className="mt-2 text-sm leading-6 text-muted">{item.excerpt}</p>}
        <Link href={`/berita/${item.slug}`} className="mt-4 inline-flex min-h-10 items-center rounded-lg px-2 text-sm font-semibold text-primary hover:bg-sage">Baca berita</Link>
      </article>)}</div> : <EmptyState title="Belum ada informasi yang dipublikasikan" description="Berita dan pengumuman akan muncul di sini setelah ditinjau dan disetujui untuk publikasi." />}
    </div>
  </>;
}
