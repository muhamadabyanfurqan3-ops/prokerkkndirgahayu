import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading } from "@/components/public/page-elements";
import { PunduhDirectory, VillageLeaderCard } from "@/components/public/village-leadership";
import { getPublishedOfficials, getPublishedVillageLeader, getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Profil Desa", description: "Profil Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya." };

export default async function ProfilPage() {
  const [profile, leader, officials] = await Promise.all([getPublishedVillageProfile(), getPublishedVillageLeader(), getPublishedOfficials()]);
  const apparatus = officials.filter((official) => official.positionTitle === "Sekretaris Desa");
  const sections = [
    { title: "Sejarah Desa", eyebrow: "Sejarah", description: profile?.history ? "Baca sejarah dan asal-usul Desa Dirgahayu." : "Sejarah dan asal-usul nama desa belum tersedia untuk ditampilkan.", href: "/profil/sejarah" },
    { title: "Visi & Misi", eyebrow: "Arah pembangunan", description: profile?.vision || profile?.mission.length ? "Lihat visi dan misi Pemerintah Desa Dirgahayu." : "Visi dan misi akan ditampilkan setelah tersedia dari dokumen resmi.", href: "/profil/visi-misi" },
    { title: "Geografis", eyebrow: "Wilayah", description: profile?.areaHectares || profile?.officeAddress ? "Informasi kondisi dan luas wilayah Desa Dirgahayu." : "Data geografis belum tersedia untuk ditampilkan.", href: "/profil/geografis" },
    { title: "Demografi", eyebrow: "Masyarakat", description: profile?.populationTotal || profile?.householdsTotal ? "Lihat ringkasan demografi desa yang telah dipublikasikan." : "Data demografi agregat belum tersedia untuk ditampilkan.", href: "/profil/demografi" },
  ];
  return (
    <>
      <PageHeader title="Profil Desa Dirgahayu" description="Informasi profil, masyarakat, dan pemerintahan Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa" }]} />
      <div className="container-page space-y-12 py-10 sm:py-14">
        <SectionHeading eyebrow="Mengenal desa" title="Informasi profil" description="Pilih bagian profil yang ingin Anda ketahui." />
        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map((section) => <LinkCard key={section.href} {...section} />)}
        </div>
        <section>
          <SectionHeading eyebrow="Pimpinan desa" title="Kepala Desa" />
          <div className="max-w-xl"><VillageLeaderCard leader={leader} /></div>
        </section>
        {apparatus.length > 0 && <section>
          <SectionHeading eyebrow="Aparatur desa" title="Perangkat Desa" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {apparatus.map((official) => <li key={official.id} className="rounded-xl border border-border bg-surface p-5"><p className="text-xs font-semibold text-secondary">{official.positionTitle}</p><h2 className="font-heading mt-1 text-lg font-semibold text-ink">{official.fullName}</h2></li>)}
          </ul>
        </section>}
        <section>
          <SectionHeading eyebrow="Pemerintahan wilayah" title="Punduh per dusun" description="Nama punduh ditampilkan sebagaimana informasi yang diberikan." />
          <PunduhDirectory />
        </section>
      </div>
    </>
  );
}
