import type { Metadata } from "next";
import Image from "next/image";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedGalleries } from "@/services/public-content";
import { getPublicMediaUrl } from "@/lib/media-url";

export const metadata: Metadata = { title: "Galeri", description: "Galeri dokumentasi Desa Dirgahayu." };
export default async function GaleriPage() {
  const galleries = await getPublishedGalleries();
  return <>
    <PageHeader title="Galeri Desa" description="Dokumentasi kegiatan dan suasana Desa Dirgahayu." breadcrumbs={[{ label: "Galeri" }]} />
    <div className="container-page py-12 sm:py-16">
      {galleries.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{galleries.map((item) => <li key={item.id} className="overflow-hidden rounded-2xl border border-[#dce5dc] bg-white">
        <div className="relative aspect-[4/3] bg-sage"><Image src={getPublicMediaUrl(item.imagePath)} alt={item.altText} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" unoptimized className="object-cover" /></div>
        <div className="p-5"><p className="text-xs font-semibold uppercase tracking-wide text-secondary">{item.category ?? "Dokumentasi desa"}</p><h2 className="font-heading mt-2 text-lg font-semibold text-ink">{item.title}</h2>
        {item.description && <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>}
        </div>
      </li>)}</ul> : <EmptyState title="Galeri belum tersedia" description="Foto dan keterangan akan ditampilkan setelah dokumentasi diverifikasi dan disetujui untuk publikasi." />}
    </div>
  </>;
}
