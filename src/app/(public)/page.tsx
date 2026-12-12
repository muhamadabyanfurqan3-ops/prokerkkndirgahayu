import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { AvailabilityNote, EmptyState, SectionHeading } from "@/components/public/page-elements";
import { DusunDirectory } from "@/components/public/dusun-directory";
import { VillageLeaderCard } from "@/components/public/village-leadership";
import { getPublishedAnnouncements, getPublishedDusuns, getPublishedGalleries, getPublishedNews, getPublishedVillageLeader, getPublishedVillageProfile } from "@/services/public-content";
import { getPublicMediaUrl } from "@/lib/media-url";

export const metadata: Metadata = {
  title: "Beranda",
  description: "Portal informasi Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya.",
};

export default async function HomePage() {
  const [dusuns, leader, profile, news, announcements, galleries] = await Promise.all([
    getPublishedDusuns(),
    getPublishedVillageLeader(),
    getPublishedVillageProfile(),
    getPublishedNews(3),
    getPublishedAnnouncements(3),
    getPublishedGalleries(),
  ]);
  const recentUpdates = [...news.map((item) => ({ ...item, kind: "Berita", href: `/berita/${item.slug}`, summary: item.excerpt })), ...announcements.map((item) => ({ ...item, kind: "Pengumuman", href: `/pengumuman/${item.slug}`, summary: item.summary }))]
    .sort((left, right) => (right.publishedAt?.getTime() ?? 0) - (left.publishedAt?.getTime() ?? 0)).slice(0, 3);
  return (
    <>
      <div className="container-page pt-6 sm:pt-8">
        <section className="relative isolate flex min-h-[520px] items-end overflow-hidden rounded-2xl bg-primary text-white sm:min-h-[580px] lg:min-h-[640px]">
          <Image
            src="/images/IMG_0014.JPG.jpeg"
            alt="Pemandangan Desa Dirgahayu dengan hamparan sawah dan perbukitan di kejauhan"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="-z-20 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#10291e]/95 via-[#10291e]/45 to-[#10291e]/10" aria-hidden="true" />
          <div className="w-full px-6 pb-8 pt-24 sm:px-10 sm:pb-12 lg:px-16 lg:pb-14">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90">
                <ShieldCheck size={15} aria-hidden="true" /> Portal informasi desa
              </p>
              <h1 className="font-heading mt-6 max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
                Selamat Datang di Desa Dirgahayu
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                Mengenal lebih dekat pemerintahan, masyarakat, dan potensi Desa Dirgahayu.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="#tentang" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-primary-hover px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary">
                  Jelajahi Desa <ArrowDown size={16} aria-hidden="true" />
                </Link>
                <Link href="/profil" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                  Profil Desa
                </Link>
              </div>
              <p className="mt-7 flex items-center gap-2 text-sm text-white/65">
                <MapPin size={16} className="text-accent" aria-hidden="true" />
                Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat
              </p>
            </div>
          </div>
        </section>
      </div>

      <section id="tentang" className="container-page scroll-mt-8 py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary">Tentang desa</p>
            <h2 className="font-heading max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl">Satu ruang informasi untuk warga dan masyarakat</h2>
          </div>
          <div className="lg:pt-2">
            <p className="text-base leading-7 text-muted">Website ini disiapkan sebagai pusat informasi tentang Desa Dirgahayu, mulai dari profil dan pemerintahan hingga potensi wilayah dan kegiatan masyarakat.</p>
            <p className="mt-4 text-sm leading-6 text-muted">Informasi akan dimuat setelah dikumpulkan dan diverifikasi bersama pemerintah desa.</p>
            <Link href="/profil" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover">Jelajahi profil desa<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Data desa" title="Sekilas Desa Dirgahayu" description="Angka publik hanya akan ditampilkan setelah diverifikasi dari sumber resmi." />
          <div className="mb-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-5 sm:p-6">
              <p className="font-heading text-4xl font-semibold tracking-[-0.04em] text-primary">{dusuns.length}</p>
              <p className="mt-1 text-sm font-medium text-ink">Dusun</p>
            </div>
            {profile?.populationTotal !== null && profile?.populationTotal !== undefined && <div className="rounded-xl border border-border bg-white p-5 sm:p-6">
              <p className="font-heading text-4xl font-semibold tracking-[-0.04em] text-primary">{new Intl.NumberFormat("id-ID").format(profile.populationTotal)}</p>
              <p className="mt-1 text-sm font-medium text-ink">Penduduk</p>
            </div>}
          </div>
          <EmptyState title="Statistik lainnya belum tersedia" description="Data jumlah penduduk, rumah tangga, kelompok tani, dan UMKM belum tersedia untuk dipublikasikan." />
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <SectionHeading eyebrow="Pemerintahan" title="Pemerintahan Desa" description="Kenali susunan pemerintahan dan perangkat Desa Dirgahayu." action={{ label: "Lihat pemerintahan", href: "/pemerintahan" }} />
        <div className="max-w-xl"><VillageLeaderCard leader={leader} /></div>
      </section>

      <section className="bg-sage/55 py-14 sm:py-16">
        <div className="container-page relative">
          <SectionHeading eyebrow="Wilayah desa" title="Wilayah & Dusun" description="Enam dusun di Desa Dirgahayu." action={{ label: "Jelajahi wilayah", href: "/wilayah" }} />
          <DusunDirectory dusuns={dusuns} />
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <SectionHeading eyebrow="Kabar desa" title="Berita & Pengumuman" description="Informasi terbaru dari pemerintah dan masyarakat Desa Dirgahayu." action={{ label: "Lihat semua informasi", href: "/berita" }} />
        {recentUpdates.length ? <div className="grid gap-4 md:grid-cols-3">{recentUpdates.map((item) => <article key={`${item.kind}-${item.slug}`} className="rounded-xl border border-border bg-white p-5">
          <p className="text-xs font-semibold text-secondary">{item.kind}{item.publishedAt ? ` · ${new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(item.publishedAt)}` : ""}</p>
          <h3 className="font-heading mt-3 text-lg font-semibold text-ink">{item.title}</h3>
          {item.summary && <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>}
          <Link href={item.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Baca informasi<ArrowRight size={15} aria-hidden="true" /></Link>
        </article>)}</div> : <EmptyState title="Belum ada berita untuk ditampilkan" description="Berita dan pengumuman akan muncul di sini setelah disiapkan dan disetujui untuk publikasi." />}
      </section>

      <section className="bg-sage/55 py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Dokumentasi" title="Galeri Desa" description="Foto kegiatan dan dokumentasi desa akan ditampilkan dengan izin publikasi yang sesuai." action={{ label: "Buka galeri", href: "/galeri" }} />
          {galleries.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{galleries.slice(0, 3).map((item) => <figure key={item.id} className="overflow-hidden rounded-xl border border-border bg-white">
            <div className="relative aspect-[4/3] bg-sage"><Image src={getPublicMediaUrl(item.imagePath)} alt={item.altText} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" unoptimized className="object-cover" /></div>
            <figcaption className="p-4"><p className="font-heading font-semibold text-ink">{item.title}</p>{item.description && <p className="mt-1 text-sm text-muted">{item.description}</p>}</figcaption>
          </figure>)}</div> : <EmptyState title="Belum ada foto yang dipublikasikan" description="Galeri akan diisi dengan dokumentasi Desa Dirgahayu yang telah diverifikasi dan disetujui untuk ditampilkan." />}
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <SectionHeading eyebrow="Lokasi" title="Temukan Desa Dirgahayu" />
        <div className="rounded-xl border border-border bg-surface p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-sage text-primary"><MapPin size={20} aria-hidden="true" /></span>
            <div>
              <h3 className="font-heading font-semibold text-ink">Desa Dirgahayu</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{profile?.officeAddress ?? "Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat"}</p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{profile?.officeHours ?? "Peta dan petunjuk lokasi akan ditambahkan setelah titik koordinat resmi desa dikonfirmasi."}</p>
            </div>
          </div>
          <AvailabilityNote>Alamat kantor, jam pelayanan, dan kanal kontak resmi belum tersedia untuk ditampilkan.</AvailabilityNote>
        </div>
      </section>
    </>
  );
}
