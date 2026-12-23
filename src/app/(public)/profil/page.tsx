import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { PageHeader, LinkCard, SectionHeading } from "@/components/public/page-elements";
import { getPublishedOfficials, getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = {
  title: "Profil Desa",
  description: "Profil Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya.",
};

const fallbackPhotos: Record<string, string> = {
  "Kepala Desa": "/images/aparatur/kades.jpg",
  "Sekretaris Desa": "/images/aparatur/sekdes.jpg",
};

function getOfficialPhoto(official: { positionTitle: string; [key: string]: unknown }) {
  const dbPhoto = official.photoUrl;
  if (typeof dbPhoto === "string" && dbPhoto.trim().length > 0) {
    return dbPhoto;
  }
  return fallbackPhotos[official.positionTitle] ?? null;
}

export default async function ProfilPage() {
  const [profile, officials] = await Promise.all([
    getPublishedVillageProfile(),
    getPublishedOfficials(),
  ]);

  const apparatus = officials.filter((official) =>
    ["Kepala Desa", "Sekretaris Desa"].includes(official.positionTitle),
  );

  const sections = [
    {
      title: "Sejarah Desa",
      eyebrow: "Sejarah",
      description: profile?.history
        ? "Baca sejarah dan asal-usul Desa Dirgahayu."
        : "Sejarah dan asal-usul nama desa belum tersedia untuk ditampilkan.",
      href: "/profil/sejarah",
    },
    {
      title: "Visi & Misi",
      eyebrow: "Arah pembangunan",
      description:
        profile?.vision || profile?.mission.length
          ? "Lihat visi dan misi Pemerintah Desa Dirgahayu."
          : "Visi dan misi akan ditampilkan setelah tersedia dari dokumen resmi.",
      href: "/profil/visi-misi",
    },
    {
      title: "Geografis",
      eyebrow: "Wilayah",
      description:
        profile?.areaHectares || profile?.officeAddress
          ? "Informasi kondisi dan luas wilayah Desa Dirgahayu."
          : "Data geografis belum tersedia untuk ditampilkan.",
      href: "/profil/geografis",
    },
    {
      title: "Demografi",
      eyebrow: "Masyarakat",
      description:
        profile?.populationTotal || profile?.householdsTotal
          ? "Lihat ringkasan demografi desa yang telah dipublikasikan."
          : "Data demografi agregat belum tersedia untuk ditampilkan.",
      href: "/profil/demografi",
    },
  ];

  return (
    <>
      <PageHeader
        title="Profil Desa Dirgahayu"
        description="Informasi tentang sejarah, arah pembangunan, kondisi wilayah, dan masyarakat desa."
        breadcrumbs={[{ label: "Profil Desa" }]}
      />
      <div className="container-page py-12 sm:py-16">
        <SectionHeading
          eyebrow="Mengenal desa"
          title="Informasi profil"
          description="Pilih bagian profil yang ingin Anda ketahui."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {sections.map((section) => (
            <LinkCard key={section.href} {...section} />
          ))}
        </div>

        <section className="mt-16 border-t border-border pt-12">
          <SectionHeading
            eyebrow="Pemerintahan desa"
            title="Aparatur Desa Dirgahayu"
            description="Kenali aparatur yang melayani masyarakat dan menjalankan pemerintahan desa."
          />
          <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
            {apparatus.map((official) => {
              const photoSrc = getOfficialPhoto(official);
              const isLeader = official.positionTitle === "Kepala Desa";

              return (
                <article
                  key={official.id}
                  className="group overflow-hidden rounded-3xl border border-[#dce5dc] bg-white shadow-[0_18px_45px_rgba(21,63,45,0.08)] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#edf2eb]">
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={`${official.positionTitle} - ${official.fullName}`}
                        className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-primary/40">
                        <Building2 size={48} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    )}

                    {isLeader && (
                      <span className="absolute left-3 top-3 rounded-full border border-[#e0bd61] bg-[#e0bd61] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#153f2d] shadow-sm">
                        Kepala Desa
                      </span>
                    )}
                  </div>

                  <div className="p-5 text-center">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-secondary">
                      {official.positionTitle}
                    </p>
                    <h3 className="font-heading mt-1.5 text-lg font-semibold text-[#153f2d]">
                      {official.fullName}
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
