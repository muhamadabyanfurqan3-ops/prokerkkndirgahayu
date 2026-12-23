import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Sprout,
  Store,
  Users,
} from "lucide-react";
import {
  getPublishedAnnouncements,
  getPublishedBusinesses,
  getPublishedDusuns,
  getPublishedFarmerGroups,
  getPublishedGalleries,
  getPublishedNews,
  getPublishedPotentials,
  getPublishedVillageLeader,
  getPublishedVillageProfile,
} from "@/services/public-content";
import { getPublicMediaUrl } from "@/lib/media-url";
import { EmptyState } from "@/components/public/page-elements";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Portal informasi Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya.",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] ${
        light ? "text-[#c6d8c9]" : "text-primary"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#c6d8c9]/70" : "bg-primary/50"}`} />
      {children}
    </p>
  );
}

export default async function HomePage() {
  const [
    dusuns,
    leader,
    profile,
    news,
    announcements,
    galleries,
    potentials,
    businesses,
    farmerGroups,
  ] = await Promise.all([
    getPublishedDusuns(),
    getPublishedVillageLeader(),
    getPublishedVillageProfile(),
    getPublishedNews(3),
    getPublishedAnnouncements(3),
    getPublishedGalleries(),
    getPublishedPotentials(),
    getPublishedBusinesses(),
    getPublishedFarmerGroups(),
  ]);

  const recentUpdates = [
    ...news.map((item) => ({
      ...item,
      kind: "Berita",
      href: `/berita/${item.slug}`,
      summary: item.excerpt,
    })),
    ...announcements.map((item) => ({
      ...item,
      kind: "Pengumuman",
      href: `/pengumuman/${item.slug}`,
      summary: item.summary,
    })),
  ]
    .sort(
      (left, right) =>
        (right.publishedAt?.getTime() ?? 0) -
        (left.publishedAt?.getTime() ?? 0),
    )
    .slice(0, 3);

  const statistics = [
    { value: dusuns.length, label: "Dusun", icon: MapPin },
    ...(profile?.populationTotal != null
      ? [
          {
            value: new Intl.NumberFormat("id-ID").format(profile.populationTotal),
            label: "Penduduk",
            icon: Users,
          },
        ]
      : []),
    ...(farmerGroups.length
      ? [{ value: farmerGroups.length, label: "Kelompok tani", icon: Sprout }]
      : []),
    ...(businesses.length
      ? [{ value: businesses.length, label: "UMKM terpublikasi", icon: Store }]
      : []),
  ].filter((item) => item.value !== 0);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[650px] overflow-hidden bg-[#10291e] text-white sm:min-h-[720px] lg:min-h-[790px]">
        <Image
          src="/images/IMG_0014.JPG.jpeg"
          alt="Hamparan alam dan perbukitan di wilayah Desa Dirgahayu"
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover object-center"
        />
        <div className="absolute inset-0 -z-20 bg-[#0d2118]/35" aria-hidden="true" />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d2118]/90 via-[#0d2118]/55 to-[#0d2118]/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d2118]/70 via-transparent to-[#0d2118]/15"
          aria-hidden="true"
        />

        <div className="container-page flex min-h-[650px] flex-col justify-between pb-8 pt-24 sm:min-h-[720px] sm:pb-10 lg:min-h-[790px] lg:pt-32">
          <div className="max-w-4xl">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-xs">
              <span className="h-px w-10 bg-[#d4b875]" />
              Website Resmi Desa Dirgahayu
            </p>
            <h1 className="font-heading max-w-4xl text-[clamp(3.25rem,8vw,7.6rem)] font-semibold leading-[0.96] tracking-[-0.075em]">
              Desa yang tumbuh,
              <br />
              <span className="text-[#d7dfd1]">masyarakat yang</span>
              <br />
              menghidupi.
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
              Mengenal lebih dekat kehidupan, pemerintahan, dan potensi Desa
              Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#jelajahi"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#e9eee5] px-6 text-sm font-semibold text-[#153f2d] transition-colors hover:bg-white"
              >
                Jelajahi desa <ArrowDown size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/profil"
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/45 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Kenali profil desa <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-20 flex flex-col gap-4 border-t border-white/30 pt-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2">
              <MapPin size={14} className="text-[#d4b875]" aria-hidden="true" />
              Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat
            </p>
            <p className="uppercase tracking-[0.16em]">Mengenal desa · Membangun bersama</p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="jelajahi" className="scroll-mt-20 bg-[#f1f2ec] py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <SectionLabel>Tentang Dirgahayu</SectionLabel>
            <h2 className="font-heading max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#1b3025] sm:text-5xl">
              Sebuah desa, dengan cerita dan potensi yang terus berkembang.
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:pb-1">
            <p className="max-w-2xl text-base leading-8 text-[#536258]">
              Desa Dirgahayu berada di Kecamatan Kadipaten, Kabupaten
              Tasikmalaya, Jawa Barat. Website ini menjadi ruang untuk mengenal
              lebih dekat profil desa, pemerintahan, wilayah, serta berbagai
              kegiatan dan potensi masyarakat.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#718076]">
              Informasi publik ditampilkan berdasarkan data yang telah
              dihimpun dan diverifikasi bersama pemerintah desa.
            </p>
            <Link
              href="/profil"
              className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#315b43] pb-2 text-sm font-semibold text-[#204b34] transition-colors hover:text-[#66836b]"
            >
              Baca profil Desa Dirgahayu <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* VERIFIED DATA */}
      <section className="bg-[#153f2d] py-14 text-white sm:py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <SectionLabel light>Dalam angka</SectionLabel>
              <h2 className="font-heading max-w-xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                Sekilas tentang desa kami.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/65">
              Data yang ditampilkan bersumber dari informasi desa yang telah
              dipublikasikan.
            </p>
          </div>
          {statistics.length ? (
            <div className="grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
              {statistics.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex min-h-36 items-start justify-between border-b border-white/20 py-7 sm:border-r sm:px-6 sm:first:pl-0 lg:border-b-0"
                  >
                    <div>
                      <p className="font-heading text-5xl font-semibold tracking-[-0.065em] sm:text-6xl">
                        {item.value}
                      </p>
                      <p className="mt-3 text-sm text-white/65">{item.label}</p>
                    </div>
                    <Icon size={20} strokeWidth={1.4} className="mt-2 text-[#c6a45b]" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="border-t border-white/20 pt-6 text-sm text-white/70">
              Data desa belum tersedia untuk ditampilkan.
            </p>
          )}
        </div>
      </section>

      {/* DUSUN */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-page">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <SectionLabel>Wilayah desa</SectionLabel>
              <h2 className="font-heading max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#1b3025] sm:text-5xl">
                Dirgahayu, dari dekat.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-5">
              <p className="max-w-lg text-sm leading-7 text-[#68756c]">
                Kenali wilayah dan lingkungan masyarakat melalui informasi
                dusun yang telah tersedia.
              </p>
              <Link
                href="/wilayah"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
              >
                Lihat seluruh wilayah <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {dusuns.length ? (
            <div className="grid gap-0 border-t border-[#dfe5dc] sm:grid-cols-2 lg:grid-cols-3">
              {dusuns.map((dusun, index) => (
                <Link
                  key={dusun.slug}
                  href={`/wilayah/${dusun.slug}`}
                  className="group flex min-h-44 flex-col justify-between border-b border-[#dfe5dc] py-6 transition-colors hover:bg-[#f5f6f1] sm:px-6 sm:first:pl-0 lg:min-h-48"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm tracking-[0.12em] text-[#a0aa9f]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-[#819083] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold tracking-[-0.04em] text-[#203c2b]">
                      {dusun.name}
                    </h3>
                    {dusun.punduh && (
                      <p className="mt-2 text-xs text-[#778278]">
                        Punduh: {dusun.punduh}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Informasi wilayah belum tersedia"
              description="Daftar dusun akan ditampilkan setelah data wilayah dipublikasikan oleh pemerintah desa."
            />
          )}
        </div>
      </section>

      {/* POTENTIALS */}
      <section className="bg-[#e8ede4] py-20 sm:py-28">
        <div className="container-page">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Potensi desa</SectionLabel>
              <h2 className="font-heading max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#1b3025] sm:text-5xl">
                Tumbuh dari tanah, berkembang bersama warga.
              </h2>
            </div>
            <Link
              href="/pertanian"
              className="inline-flex w-fit items-center gap-2 pb-1 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
            >
              Jelajahi potensi <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {potentials.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {potentials.slice(0, 3).map((item, index) => (
                <Link
                  href="/pertanian"
                  key={item.id}
                  className="group block bg-white"
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-[#d8e1d5]">
                    {item.imagePath ? (
                      <Image
                        src={getPublicMediaUrl(item.imagePath)}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        unoptimized
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-[#dce5d8]">
                        <Sprout size={42} strokeWidth={1} className="text-[#64816a]" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute left-4 top-4 bg-[#153f2d] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white">
                      {item.category || "Potensi desa"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-5 py-5">
                    <div>
                      <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[#203c2b]">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#718076]">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <span className="mt-1 text-[#66836b]">
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                  <span className="sr-only">Lihat informasi potensi desa {item.title}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex min-h-64 flex-col justify-between bg-[#153f2d] p-7 text-white sm:p-9">
                <Sprout size={28} strokeWidth={1.3} className="text-[#c6a45b]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">Pertanian</p>
                  <h3 className="font-heading mt-3 text-3xl font-semibold tracking-[-0.04em]">Potensi yang dirawat bersama.</h3>
                </div>
              </div>
              <div className="flex min-h-64 flex-col justify-between bg-[#d9e2d5] p-7 text-[#203c2b] sm:p-9">
                <Users size={28} strokeWidth={1.3} className="text-[#54775b]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6b7d6d]">Masyarakat</p>
                  <h3 className="font-heading mt-3 text-3xl font-semibold tracking-[-0.04em]">Kekuatan tumbuh dari warga.</h3>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* UMKM */}
      <section className="bg-[#f1f2ec] py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <SectionLabel>Usaha masyarakat</SectionLabel>
            <h2 className="font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#1b3025] sm:text-5xl">
              Karya lokal, cerita yang layak dikenal.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#68756c]">
              Temukan usaha dan produk masyarakat Desa Dirgahayu yang telah
              terdaftar dan disetujui untuk ditampilkan.
            </p>
            <Link
              href="/umkm"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#315b43] pb-2 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
            >
              Lihat direktori UMKM <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="border-t border-[#d9e0d7]">
            {businesses.length ? (
              businesses.slice(0, 4).map((business, index) => (
                <Link
                  href={`/umkm/${business.slug}`}
                  key={business.id}
                  className="group flex items-center gap-4 border-b border-[#d9e0d7] py-5 sm:gap-6"
                >
                  <span className="font-heading w-7 shrink-0 text-xs text-[#9aa69a]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative size-16 shrink-0 overflow-hidden bg-[#dce5d8] sm:size-20">
                    {business.photoPath ? (
                      <Image
                        src={getPublicMediaUrl(business.photoPath)}
                        alt={business.businessName}
                        fill
                        sizes="80px"
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center">
                        <Store size={23} strokeWidth={1.3} className="text-[#64816a]" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading truncate text-lg font-semibold tracking-[-0.03em] text-[#203c2b] sm:text-xl">
                      {business.businessName}
                    </h3>
                    <p className="mt-1 text-xs text-[#788579]">
                      {[business.category, business.dusun?.name ? `Dusun ${business.dusun.name}` : null]
                        .filter(Boolean)
                        .join(" · ") || "Usaha masyarakat"}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#66836b] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))
            ) : (
              <div className="py-8">
                <EmptyState
                  title="Direktori UMKM sedang disiapkan"
                  description="Informasi usaha masyarakat akan ditampilkan setelah data dan persetujuan publikasi tersedia."
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* GOVERNMENT */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-8 border-y border-[#e0e6de] py-9 sm:grid-cols-[1fr_1fr] sm:items-center sm:py-12">
          <div>
            <SectionLabel>Pemerintahan desa</SectionLabel>
            <h2 className="font-heading max-w-lg text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#1b3025] sm:text-4xl">
              Mengenal mereka yang melayani masyarakat.
            </h2>
          </div>
          <div className="flex flex-col gap-5 sm:items-start sm:border-l sm:border-[#e0e6de] sm:pl-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#728174]">
                {leader?.positionTitle ?? "Kepala Desa"}
              </p>
              <p className="font-heading mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#203c2b]">
                {leader?.fullName ?? "Informasi belum tersedia"}
              </p>
            </div>
            <Link
              href="/pemerintahan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
            >
              Lihat struktur pemerintahan <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="bg-[#e8ede4] py-20 sm:py-28">
        <div className="container-page">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Kabar dari desa</SectionLabel>
              <h2 className="font-heading text-4xl font-semibold tracking-[-0.055em] text-[#1b3025] sm:text-5xl">
                Cerita dan informasi terbaru.
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
            >
              Semua informasi <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {recentUpdates.length ? (
            <div className="grid gap-0 border-t border-[#cfd9ce] md:grid-cols-3">
              {recentUpdates.map((item, index) => (
                <article
                  key={`${item.kind}-${item.slug}`}
                  className="flex min-h-64 flex-col border-b border-[#cfd9ce] py-6 md:px-6 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-l-[#cfd9ce]"
                >
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#54745b]">
                    <CalendarDays size={13} aria-hidden="true" />
                    {item.kind}
                  </div>
                  {item.publishedAt && (
                    <p className="mt-3 text-xs text-[#7a887b]">{formatDate(item.publishedAt)}</p>
                  )}
                  <h3 className="font-heading mt-4 text-xl font-semibold leading-snug tracking-[-0.035em] text-[#203c2b]">
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6c7a6e]">
                      {item.summary}
                    </p>
                  )}
                  <Link
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
                  >
                    Baca selengkapnya <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada informasi terbaru"
              description="Berita dan pengumuman akan muncul di sini setelah dipublikasikan."
            />
          )}
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-page">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Dokumentasi</SectionLabel>
              <h2 className="font-heading text-4xl font-semibold tracking-[-0.055em] text-[#1b3025] sm:text-5xl">
                Potret kehidupan Dirgahayu.
              </h2>
            </div>
            <Link
              href="/galeri"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#204b34] hover:text-[#66836b]"
            >
              Buka galeri <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {galleries.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleries.slice(0, 3).map((item, index) => (
                <figure
                  key={item.id}
                  className={`group relative overflow-hidden bg-[#dce5d8] ${
                    index === 0 ? "sm:row-span-2 sm:min-h-[440px]" : "min-h-52"
                  }`}
                >
                  <div className={`relative ${index === 0 ? "h-full min-h-[440px]" : "aspect-[5/3]"}`}>
                    <Image
                      src={getPublicMediaUrl(item.imagePath)}
                      alt={item.altText}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10291e]/65 via-transparent to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="font-heading text-lg font-semibold">{item.title}</p>
                      {item.description && (
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/75">
                          {item.description}
                        </p>
                      )}
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Galeri sedang disiapkan"
              description="Dokumentasi desa akan ditampilkan setelah foto disetujui untuk publikasi."
            />
          )}
        </div>
      </section>

      {/* LOCATION / CLOSING */}
      <section className="bg-[#153f2d] py-16 text-white sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <SectionLabel light>Temukan kami</SectionLabel>
            <h2 className="font-heading max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl">
              Mari mengenal Desa Dirgahayu lebih dekat.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/70">
              {profile?.officeAddress ??
                "Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat."}
            </p>
          </div>
          <div className="border-t border-white/25 pt-6 lg:justify-self-end lg:border-l lg:border-t-0 lg:pl-8">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-1 shrink-0 text-[#c6a45b]" aria-hidden="true" />
              <div>
                <p className="font-heading text-xl font-semibold">Desa Dirgahayu</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-white/65">
                  Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat
                </p>
              </div>
            </div>
            <Link
              href="/kontak"
              className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#e9eee5] px-5 text-sm font-semibold text-[#153f2d] transition-colors hover:bg-white"
            >
              Informasi kontak <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
