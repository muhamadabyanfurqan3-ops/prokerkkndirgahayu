import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Profil Desa", description: "Profil Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya." };

export default async function ProfilPage() {
  const profile = await getPublishedVillageProfile();
  const sections = [
    { title: "Sejarah Desa", eyebrow: "Sejarah", description: profile?.history ? "Baca sejarah dan asal-usul Desa Dirgahayu." : "Sejarah dan asal-usul nama desa belum tersedia untuk ditampilkan.", href: "/profil/sejarah" },
    { title: "Visi & Misi", eyebrow: "Arah pembangunan", description: profile?.vision || profile?.mission.length ? "Lihat visi dan misi Pemerintah Desa Dirgahayu." : "Visi dan misi akan ditampilkan setelah tersedia dari dokumen resmi.", href: "/profil/visi-misi" },
    { title: "Geografis", eyebrow: "Wilayah", description: profile?.areaHectares || profile?.officeAddress ? "Informasi kondisi dan luas wilayah Desa Dirgahayu." : "Data geografis belum tersedia untuk ditampilkan.", href: "/profil/geografis" },
    { title: "Demografi", eyebrow: "Masyarakat", description: profile?.populationTotal || profile?.householdsTotal ? "Lihat ringkasan demografi desa yang telah dipublikasikan." : "Data demografi agregat belum tersedia untuk ditampilkan.", href: "/profil/demografi" },
  ];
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
