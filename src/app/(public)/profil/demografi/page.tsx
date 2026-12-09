import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Demografi", description: "Informasi demografi Desa Dirgahayu." };
export default function DemografiPage() {
  return <InformationPage title="Demografi Desa" description="Ringkasan informasi kependudukan Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Demografi" }]} emptyTitle="Data demografi belum tersedia" emptyDescription="Ringkasan demografi agregat akan ditampilkan setelah diverifikasi. Data pribadi penduduk tidak ditampilkan di website publik." />;
}
