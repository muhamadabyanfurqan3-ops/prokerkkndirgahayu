import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getDusunBySlug, dusuns } from "@/data/village";

type DusunPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dusuns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DusunPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dusun = getDusunBySlug(slug);
  return { title: dusun?.name ?? "Wilayah", description: dusun ? `Informasi ${dusun.name} di Desa Dirgahayu.` : "Informasi wilayah Desa Dirgahayu." };
}

export default async function DusunDetailPage({ params }: DusunPageProps) {
  const { slug } = await params;
  const dusun = getDusunBySlug(slug);
  if (!dusun) notFound();

  return <>
    <PageHeader title={dusun.name} description="Informasi wilayah di Desa Dirgahayu." breadcrumbs={[{ label: "Wilayah", href: "/wilayah" }, { label: dusun.name }]} />
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="rounded-xl border border-border bg-surface p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">Punduh</p>
          <h2 className="font-heading mt-2 text-xl font-semibold text-ink">{dusun.punduh}</h2>
        </section>
        <EmptyState title="Informasi lainnya belum tersedia" description="Keterangan wilayah, foto, informasi geografis, kelompok tani, komoditas, UMKM, dan lokasi akan ditambahkan setelah tersedia dan terverifikasi." />
      </div>
    </div>
  </>;
}
