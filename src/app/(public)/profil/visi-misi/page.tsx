import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Visi & Misi", description: "Visi dan misi Pemerintah Desa Dirgahayu." };
export default function VisiMisiPage() {
  return <InformationPage title="Visi & Misi" description="Arah dan komitmen pembangunan Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Visi & Misi" }]} emptyTitle="Visi dan misi belum tersedia" emptyDescription="Pernyataan visi dan misi akan ditampilkan sesuai dokumen resmi pemerintah desa." />;
}
