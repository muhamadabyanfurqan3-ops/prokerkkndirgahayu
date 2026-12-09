import type { Metadata } from "next";
import { InformationPage } from "@/components/public/information-page";

export const metadata: Metadata = { title: "Kelompok Tani", description: "Direktori kelompok tani Desa Dirgahayu." };
export default function KelompokTaniPage() {
  return <InformationPage title="Kelompok Tani" description="Direktori kelompok tani dan informasi pertanian Desa Dirgahayu." breadcrumbs={[{ label: "Pertanian", href: "/pertanian" }, { label: "Kelompok Tani" }]} emptyTitle="Daftar kelompok tani belum tersedia" emptyDescription="Nama kelompok, dusun, pengurus, komoditas, dan kontak yang disetujui akan ditampilkan setelah data diverifikasi." />;
}
