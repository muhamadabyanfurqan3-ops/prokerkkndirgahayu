import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Images, MapPinned, UserRound } from "lucide-react";
import { EmptyState, PageHeader, SectionHeading } from "@/components/public/page-elements";
import { getPublishedDusun } from "@/services/public-content";
import { getPublicMediaUrl } from "@/lib/media-url";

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
    <PageHeader title={name} description={`Kenali punduh, lingkungan RT/RW, sejarah, dan kehidupan di ${name}.`} breadcrumbs={[{ label: "Wilayah", href: "/wilayah" }, { label: name }]} />
    <div className="container-page space-y-16 py-12 sm:space-y-20 sm:py-16">
      <section>
        <SectionHeading eyebrow="Pemerintahan dusun" title="Punduh dusun" description="Informasi pengurus dusun akan dilengkapi bersama pemerintah desa." />
        <div className="grid overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_14px_42px_rgba(21,63,45,0.06)] md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-sage sm:min-h-80">
            {dusun.punduhPhotoPath ? (
              <Image src={getPublicMediaUrl(dusun.punduhPhotoPath)} alt={`Foto ${punduh}, Punduh ${dusun.name}`} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" unoptimized />
            ) : (
              <div className="flex flex-col items-center gap-3 text-secondary">
                <span className="flex size-20 items-center justify-center rounded-full border border-secondary/20 bg-surface/70"><UserRound size={36} strokeWidth={1.3} aria-hidden="true" /></span>
                <span className="text-xs font-medium">Foto punduh akan ditambahkan</span>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">Punduh {dusun.name}</p>
            <h2 className="font-heading mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#183d2c] sm:text-3xl">{punduh || "Nama punduh belum tersedia"}</h2>
            <p className="mt-2 text-sm font-medium text-muted">{dusun.officials[0]?.positionTitle ?? "Punduh"}</p>
            <div className="mt-7 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Nama</p><p className="mt-1 text-sm font-medium text-ink">{punduh || "Belum tersedia"}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Jabatan</p><p className="mt-1 text-sm font-medium text-ink">Punduh</p></div>
              {dusun.punduhSince && <div><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Mulai menjabat</p><p className="mt-1 text-sm font-medium text-ink">{dusun.punduhSince}</p></div>}
            </div>
            {!dusun.punduhSince && <p className="mt-5 text-xs leading-6 text-muted">Foto dan keterangan tambahan dapat dimasukkan setelah data punduh dikumpulkan.</p>}
          </div>
        </div>
      </section>

      {dusun.featuredCrops.length > 0 && <section>
        <SectionHeading eyebrow="Potensi dusun" title="Hasil tani unggulan" description={`Komoditas pertanian yang menjadi unggulan ${name}.`} />
        <div className="flex flex-wrap gap-3">{dusun.featuredCrops.map((crop) => <span key={crop} className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink">{crop}</span>)}</div>
      </section>}

      <section>
        <SectionHeading eyebrow="Cerita wilayah" title="Sejarah singkat dusun" description="Catatan tentang asal-usul, perkembangan, dan ciri khas dusun." />
        {dusun.history ? <div className="max-w-4xl rounded-2xl border border-border bg-surface p-6 text-sm leading-7 text-muted sm:p-8">{dusun.history}</div> : <EmptyState title="Sejarah dusun belum ditambahkan" description="Bagian ini siap diisi dengan sejarah singkat setelah informasi dari warga dan aparatur dusun tersedia." icon="book" />}
      </section>

      <section>
        <SectionHeading eyebrow="Pembagian lingkungan" title="RW dan RT" description={`Susunan wilayah ${name} berdasarkan data yang tersedia.`} />
        {dusun.neighborhoods.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dusun.neighborhoods.map((neighborhood) => (
              <article key={neighborhood.rw} className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-sage text-primary"><MapPinned size={19} aria-hidden="true" /></span>
                  <h3 className="font-heading text-lg font-semibold text-ink">RW {neighborhood.rw}</h3>
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Wilayah RT</p>
                <div className="mt-2 flex flex-wrap gap-2">{neighborhood.rts.map((rt) => <span key={rt} className="rounded-full bg-sage px-3 py-1.5 text-xs font-semibold text-primary">RT {rt}</span>)}</div>
              </article>
            ))}
          </div>
        ) : <EmptyState title="Data RT/RW belum tersedia" description="Susunan RT dan RW akan ditampilkan setelah diverifikasi." />}
      </section>

      <section>
        <SectionHeading eyebrow="Dokumentasi" title={`Galeri ${name}`} description="Foto kegiatan, tempat, dan kehidupan masyarakat dusun." />
        {dusun.gallery.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dusun.gallery.map((photo) => <figure key={photo.id} className="overflow-hidden rounded-2xl border border-border bg-surface"><div className="relative aspect-[4/3]"><Image src={getPublicMediaUrl(photo.imagePath)} alt={photo.altText} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" unoptimized /></div>{photo.caption && <figcaption className="p-4 text-sm text-muted">{photo.caption}</figcaption>}</figure>)}
          </div>
        ) : <EmptyState title="Galeri foto belum tersedia" description="Foto-foto dusun akan ditambahkan di sini setelah dikumpulkan dan siap ditampilkan." icon="question" />}
      </section>
    </div>
  </>;
}
