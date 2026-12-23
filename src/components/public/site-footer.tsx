import Link from "next/link";
import { MapPin } from "lucide-react";
import { VillageBrand } from "@/components/brand/village-brand";

const links = [
  { label: "Profil Desa", href: "/profil" },
  { label: "Pemerintahan", href: "/pemerintahan" },
  { label: "Wilayah", href: "/wilayah" },
  { label: "Pertanian", href: "/pertanian" },
  { label: "UMKM", href: "/umkm" },
  { label: "Berita & informasi", href: "/berita" },
  { label: "Pengumuman", href: "/pengumuman" },
  { label: "Layanan publik", href: "/layanan" },
  { label: "Galeri", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

export function SiteFooter() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_0.8fr_1fr] md:py-14">
        <div>
          <VillageBrand inverse />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            Portal informasi resmi Desa Dirgahayu. Informasi publik akan ditampilkan setelah diverifikasi bersama pemerintah desa.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-sm font-semibold">Navigasi</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {links.map((link) => <li key={link.href}><Link className="transition-colors hover:text-white" href={link.href}>{link.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-sm font-semibold">Lokasi administratif</h2>
          <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
            <MapPin size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
            <span>Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat</span>
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex min-h-14 items-center text-xs text-white/60">
          © {new Date().getFullYear()} Pemerintah Desa Dirgahayu
        </div>
      </div>
    </footer>
  );
}
