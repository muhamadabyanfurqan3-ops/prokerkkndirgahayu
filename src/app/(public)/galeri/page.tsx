import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Galeri", description: "Galeri dokumentasi Desa Dirgahayu." };
export default function GaleriPage() {
  return <InformationPage title="Galeri Desa" description="Dokumentasi kegiatan dan suasana Desa Dirgahayu." breadcrumbs={[{ label: "Galeri" }]} emptyTitle="Galeri belum tersedia" emptyDescription="Foto dan keterangan akan ditampilkan setelah dokumentasi diverifikasi dan disetujui untuk publikasi." />;
}
