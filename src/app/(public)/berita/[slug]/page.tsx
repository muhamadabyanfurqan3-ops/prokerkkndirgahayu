import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/public/page-elements";
import { getPublishedNewsArticle } from "@/services/public-content";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedNewsArticle(slug);
  return { title: article?.title ?? "Berita", description: article?.excerpt ?? "Informasi Desa Dirgahayu." };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedNewsArticle(slug);
  if (!article) notFound();
  return <>
    <PageHeader title={article.title} description={article.excerpt ?? "Informasi Desa Dirgahayu."} breadcrumbs={[{ label: "Berita & Informasi", href: "/berita" }, { label: article.title }]} />
    <article className="container-page py-10 sm:py-14">
      <time dateTime={article.publishedAt?.toISOString()} className="text-sm font-medium text-secondary">{article.publishedAt ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(article.publishedAt) : ""}</time>
      <div className="mt-5 max-w-3xl whitespace-pre-line text-base leading-8 text-ink">{article.content}</div>
    </article>
  </>;
}
