import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedDusun } from "@/services/public-content";

type DusunPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const dusuns = await import("@/services/public-content").then(({ getPublishedDusuns }) => getPublishedDusuns());
  return dusuns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DusunPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dusun = await getPublishedDusun(slug);
  return { title: dusun ? `Dusun ${dusun.name}` : "Wilayah", description: dusun ? `Informasi Dusun ${dusun.name} di Desa Dirgahayu.` : "Informasi wilayah Desa Dirgahayu." };
}

export default async function DusunDetailPage({ params }: DusunPageProps) {
  const { slug } = await params;
  const dusun = await getPublishedDusun(slug);
  if (!dusun) notFound();
  const name = `Dusun ${dusun.name}`;
  const punduh = dusun.officials[0]?.fullName ?? dusun.headName;

  return <>
    <PageHeader title={name} description="Informasi wilayah di Desa Dirgahayu." breadcrumbs={[{ label: "Wilayah", href: "/wilayah" }, { label: name }]} />
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="rounded-xl border border-border bg-surface p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">Punduh</p>
          <h2 className="font-heading mt-2 text-xl font-semibold text-ink">{punduh ?? "Informasi punduh belum tersedia"}</h2>
          {dusun.description && <p className="mt-4 text-sm leading-6 text-muted">{dusun.description}</p>}
        </section>
        <EmptyState title="Informasi lainnya belum tersedia" description="Keterangan wilayah, foto, informasi geografis, kelompok tani, komoditas, UMKM, dan lokasi akan ditambahkan setelah tersedia dan terverifikasi." />
      </div>
    </div>
  </>;
}
