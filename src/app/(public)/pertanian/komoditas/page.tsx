import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Komoditas Pertanian", description: "Informasi komoditas pertanian Desa Dirgahayu." };
export default function KomoditasPage() {
  return <InformationPage title="Komoditas Pertanian" description="Informasi hasil pertanian dan komoditas di Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian", href: "/pertanian" }, { label: "Komoditas" }]} emptyTitle="Informasi komoditas belum tersedia" emptyDescription="Jenis komoditas dan keterangan pendukung akan diterbitkan setelah dikonfirmasi. Data produksi hanya ditampilkan jika telah diverifikasi." />;
}
