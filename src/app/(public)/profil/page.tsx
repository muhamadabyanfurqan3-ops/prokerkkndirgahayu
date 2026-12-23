import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { PageHeader, LinkCard, SectionHeading } from "@/components/public/page-elements";
import { getPublishedOfficials, getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Profil Desa", description: "Profil Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya." };

export default async function ProfilPage() {
  const [profile, officials] = await Promise.all([
    getPublishedVillageProfile(),
    getPublishedOfficials(),
  ]);
  const apparatus = officials.filter((official) =>
    ["Kepala Desa", "Sekretaris Desa"].includes(official.positionTitle),
  );
  const sections = [
    { title: "Sejarah Desa", eyebrow: "Sejarah", description: profile?.history ? "Baca sejarah dan asal-usul Desa Dirgahayu." : "Sejarah dan asal-usul nama desa belum tersedia untuk ditampilkan.", href: "/profil/sejarah" },
    { title: "Visi & Misi", eyebrow: "Arah pembangunan", description: profile?.vision || profile?.mission.length ? "Lihat visi dan misi Pemerintah Desa Dirgahayu." : "Visi dan misi akan ditampilkan setelah tersedia dari dokumen resmi.", href: "/profil/visi-misi" },
    { title: "Geografis", eyebrow: "Wilayah", description: profile?.areaHectares || profile?.officeAddress ? "Informasi kondisi dan luas wilayah Desa Dirgahayu." : "Data geografis belum tersedia untuk ditampilkan.", href: "/profil/geografis" },
    { title: "Demografi", eyebrow: "Masyarakat", description: profile?.populationTotal || profile?.householdsTotal ? "Lihat ringkasan demografi desa yang telah dipublikasikan." : "Data demografi agregat belum tersedia untuk ditampilkan.", href: "/profil/demografi" },
  ];
  return (
    <>
      <PageHeader title="Profil Desa Dirgahayu" description="Informasi tentang sejarah, arah pembangunan, kondisi wilayah, dan masyarakat desa." breadcrumbs={[{ label: "Profil Desa" }]} />
      <div className="container-page py-12 sm:py-16">
        <SectionHeading eyebrow="Mengenal desa" title="Informasi profil" description="Pilih bagian profil yang ingin Anda ketahui." />
        <div className="grid gap-5 sm:grid-cols-2">
          {sections.map((section) => <LinkCard key={section.href} {...section} />)}
        </div>

        <section className="mt-16 border-t border-border pt-12">
          <SectionHeading
            eyebrow="Pemerintahan desa"
            title="Aparatur Desa Dirgahayu"
            description="Kenali aparatur yang melayani masyarakat dan menjalankan pemerintahan desa."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {apparatus.map((official) => (
              <article key={official.id} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-sage text-primary">
                  <Building2 size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">{official.positionTitle}</p>
                  <h3 className="font-heading mt-1 text-lg font-semibold text-ink">{official.fullName}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
