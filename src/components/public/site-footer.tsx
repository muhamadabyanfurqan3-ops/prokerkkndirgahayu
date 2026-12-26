
import Link from "next/link";
import {
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { VillageBrand } from "@/components/brand/village-brand";
import { getPublishedVillageProfile } from "@/services/public-content";

const navLinks = [
  { label: "Profil Desa", href: "/profil" },
  { label: "Wilayah", href: "/wilayah" },
  { label: "Pertanian", href: "/pertanian" },
  { label: "Galeri", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

const exploreLinks = [
  { label: "Website Kemendesa", href: "https://kemendesa.go.id" },
  { label: "Website Kemendagri", href: "https://kemendagri.go.id" },
  { label: "Website Kab. Tasikmalaya", href: "https://tasikmalayakab.go.id" },
  { label: "Cek DPT Online", href: "https://cekdptonline.kpu.go.id" },
  { label: "Cek Bansos Kemensos", href: "https://cekbansos.kemensos.go.id" },
];

export async function SiteFooter() {
  const profile = await getPublishedVillageProfile();
  const whatsappDigits = profile?.officialWhatsapp?.replace(/[^\d]/g, "");

  return (
    <footer className="w-full min-w-0 overflow-x-clip bg-primary text-white">
      <div className="container-page grid w-full min-w-0 grid-cols-1 gap-8 py-9 sm:grid-cols-2 sm:gap-10 sm:py-11 lg:grid-cols-[1.4fr_1fr_0.8fr_1fr] lg:gap-8 lg:py-14">

        {/* Logo dan Alamat */}
        <div className="min-w-0">
          <VillageBrand inverse />

          <p className="mt-4 flex min-w-0 max-w-sm items-start gap-2 text-sm leading-6 text-white/80">
            <MapPin
              size={17}
              className="mt-1 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="min-w-0 break-words">
              {profile?.officeAddress ??
                "Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat"}
            </span>
          </p>
        </div>

        {/* Hubungi Kami */}
        <div className="min-w-0">
          <h2 className="font-heading text-base font-semibold text-white">
            Hubungi Kami
          </h2>

          <ul className="mt-3 space-y-3 text-sm text-white/80">
            {profile?.officePhone && (
              <li>
                <a
                  href={`tel:${profile.officePhone.replace(/[^+\d]/g, "")}`}
                  className="flex min-w-0 items-start gap-2 break-words !text-white/80 transition-colors hover:!text-[#e0bd61]"
                >
                  <Phone
                    size={15}
                    className="mt-1 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-all">
                    {profile.officePhone}
                  </span>
                </a>
              </li>
            )}

            {profile?.officialWhatsapp && (
              <li>
                <a
                  href={
                    whatsappDigits
                      ? `https://wa.me/${whatsappDigits}`
                      : "/kontak"
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-w-0 items-start gap-2 !text-white/80 transition-colors hover:!text-[#e0bd61]"
                >
                  <MessageCircle
                    size={15}
                    className="mt-1 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">
                    WhatsApp: {profile.officialWhatsapp}
                  </span>
                </a>
              </li>
            )}

            {!profile?.officePhone && !profile?.officialWhatsapp && (
              <li>
                <Link
                  href="/kontak"
                  className="!text-white/80 underline decoration-white/35 underline-offset-4 hover:!text-[#e0bd61]"
                >
                  Lihat halaman kontak
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Navigasi */}
        <div className="min-w-0">
          <h2 className="font-heading text-base font-semibold text-white">
            Navigasi
          </h2>

          <ul className="mt-3 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="!text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:!text-[#e0bd61]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Jelajahi */}
        <div className="min-w-0">
          <h2 className="font-heading text-base font-semibold text-white">
            Jelajahi
          </h2>

          <ul className="mt-3 space-y-2.5 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="break-words !text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:!text-[#e0bd61]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="w-full border-t border-white/15">
        <div className="container-page flex w-full min-w-0 flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-center text-xs leading-5 text-white/65 sm:text-left">
            © {new Date().getFullYear()} KKN 76 Dirgahayu | Universitas Siliwangi
          </p>

          <Link
            href="/kontak"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#e0bd61] bg-[#e0bd61] px-4 py-2.5 text-xs font-bold !text-[#153f2d] shadow-sm transition-colors hover:border-[#f0d47e] hover:bg-[#f0d47e]"
          >
            <Headphones size={15} aria-hidden="true" />
            <span>Pengaduan</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
