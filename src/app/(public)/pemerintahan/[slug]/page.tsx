import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/public/page-elements";
import { getPublishedOfficial } from "@/services/public-content";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const official = await getPublishedOfficial(slug);
  return { title: official?.fullName ?? "Pemerintahan Desa", description: official?.responsibilities ?? "Informasi Pemerintah Desa Dirgahayu." };
}

export default async function OfficialDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const official = await getPublishedOfficial(slug);
  if (!official) notFound();
  return <>
    <PageHeader title={official.fullName} description={official.positionTitle} breadcrumbs={[{ label: "Pemerintahan", href: "/pemerintahan" }, { label: official.fullName }]} />
    <article className="container-page py-10 sm:py-14"><div className="max-w-3xl rounded-xl border border-border bg-surface p-5 sm:p-7">
      {official.dusun && <p className="text-sm text-muted">Wilayah tugas: Dusun {official.dusun.name}</p>}
      {official.responsibilities && <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted">{official.responsibilities}</p>}
      {(official.termStart || official.termEnd) && <p className="mt-4 text-sm text-muted">Masa jabatan: {official.termStart?.toLocaleDateString("id-ID") ?? "—"} – {official.termEnd?.toLocaleDateString("id-ID") ?? "—"}</p>}
    </div></article>
  </>;
}
