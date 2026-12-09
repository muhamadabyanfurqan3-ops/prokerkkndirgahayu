import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Berita & Informasi", description: "Berita, pengumuman, dan informasi Desa Dirgahayu." };
export default function BeritaPage() {
  return <InformationPage title="Berita & Informasi" description="Berita desa, pengumuman, dan informasi kegiatan untuk masyarakat." breadcrumbs={[{ label: "Berita & Informasi" }]} emptyTitle="Belum ada informasi yang dipublikasikan" emptyDescription="Berita dan pengumuman akan muncul di sini setelah ditinjau dan disetujui untuk publikasi." />;
}
