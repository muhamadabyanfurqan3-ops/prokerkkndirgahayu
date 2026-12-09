import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Kondisi Geografis", description: "Informasi geografis Desa Dirgahayu." };
export default function GeografisPage() {
  return <InformationPage title="Kondisi Geografis" description="Letak, kondisi, luas, dan batas wilayah Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Geografis" }]} emptyTitle="Informasi geografis belum tersedia" emptyDescription="Kondisi dan batas wilayah akan ditampilkan setelah data resmi desa diverifikasi." />;
}
