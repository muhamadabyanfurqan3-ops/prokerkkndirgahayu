import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Sejarah Desa", description: "Sejarah Desa Dirgahayu." };
export default function SejarahPage() {
  return <InformationPage title="Sejarah Desa" description="Sejarah dan asal-usul Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Sejarah" }]} emptyTitle="Sejarah desa belum tersedia" emptyDescription="Kisah sejarah dan asal-usul nama Desa Dirgahayu akan dimuat setelah diverifikasi dari sumber desa." />;
}
