import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading } from "@/components/public/page-elements";

export const metadata: Metadata = { title: "Profil Desa", description: "Profil Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya." };

const sections = [
  { title: "Sejarah Desa", eyebrow: "Sejarah", description: "Sejarah dan asal-usul nama desa akan dimuat setelah dikonfirmasi dari sumber resmi.", href: "/profil/sejarah" },
  { title: "Visi & Misi", eyebrow: "Arah pembangunan", description: "Visi dan misi akan ditampilkan sesuai dokumen resmi pemerintah desa.", href: "/profil/visi-misi" },
  { title: "Geografis", eyebrow: "Wilayah", description: "Kondisi, luas, dan batas wilayah menunggu data yang sudah diverifikasi.", href: "/profil/geografis" },
  { title: "Demografi", eyebrow: "Masyarakat", description: "Ringkasan demografi hanya akan ditampilkan dari data agregat yang telah disetujui.", href: "/profil/demografi" },
];

export default function ProfilPage() {
  return (
    <>
      <PageHeader title="Profil Desa Dirgahayu" description="Informasi tentang sejarah, arah pembangunan, kondisi wilayah, dan masyarakat desa." breadcrumbs={[{ label: "Profil Desa" }]} />
      <div className="container-page py-10 sm:py-14">
        <SectionHeading eyebrow="Mengenal desa" title="Informasi profil" description="Pilih bagian profil yang ingin Anda ketahui." />
        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map((section) => <LinkCard key={section.href} {...section} />)}
        </div>
      </div>
    </>
  );
}
