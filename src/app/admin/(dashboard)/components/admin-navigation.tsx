"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Images, LayoutDashboard, Map, Newspaper, Package, ShieldCheck, Store, Users, Wheat } from "lucide-react";
import { canManageModule, type AdminModule } from "@/lib/admin/modules";
import type { AdminRole } from "@/generated/prisma/enums";

const links: { label: string; href: string; icon: typeof LayoutDashboard; module?: AdminModule }[] = [
  { label: "Ringkasan", href: "/admin", icon: LayoutDashboard },
  { label: "Profil Desa", href: "/admin/profil", icon: FileText, module: "profil" },
  { label: "Pemerintahan", href: "/admin/pemerintahan", icon: Users, module: "pemerintahan" },
  { label: "Wilayah & Dusun", href: "/admin/dusun", icon: Map, module: "dusun" },
  { label: "Kelompok Tani", href: "/admin/kelompok-tani", icon: Wheat, module: "kelompok-tani" },
  { label: "Kontak Kelompok Tani", href: "/admin/kontak-kelompok-tani", icon: Users, module: "kontak-kelompok-tani" },
  { label: "Komoditas Kelompok Tani", href: "/admin/kelompok-komoditas", icon: Wheat, module: "kelompok-komoditas" },
  { label: "Komoditas", href: "/admin/komoditas", icon: Package, module: "komoditas" },
  { label: "UMKM", href: "/admin/umkm", icon: Store, module: "umkm" },
  { label: "Nama Pemilik UMKM", href: "/admin/pemilik-umkm", icon: Users, module: "pemilik-umkm" },
  { label: "Kontak UMKM", href: "/admin/kontak-umkm", icon: Store, module: "kontak-umkm" },
  { label: "Berita", href: "/admin/berita", icon: Newspaper, module: "berita" },
  { label: "Pengumuman", href: "/admin/pengumuman", icon: FileText, module: "pengumuman" },
  { label: "Potensi Desa", href: "/admin/potensi", icon: Map, module: "potensi" },
  { label: "Layanan Publik", href: "/admin/layanan", icon: FileText, module: "layanan" },
  { label: "Kategori Berita", href: "/admin/kategori-berita", icon: FileText, module: "kategori-berita" },
  { label: "Galeri", href: "/admin/galeri", icon: Images, module: "galeri" },
  { label: "Pengaturan Situs", href: "/admin/pengaturan", icon: ShieldCheck, module: "pengaturan" },
  { label: "Pengelolaan Admin", href: "/admin/admin", icon: ShieldCheck, module: "admin" },
];

export function AdminNavigation({ role, assignedModules }: { role: AdminRole; assignedModules: string[] }) {
  const pathname = usePathname();
  const profile = { role, assigned_modules: assignedModules };
  return (
    <nav aria-label="Navigasi dashboard" className="flex gap-1 overflow-x-auto px-3 py-3 lg:flex-col lg:overflow-visible">
      {links.filter((item) => !item.module || canManageModule(profile, item.module)).map(({ label, href, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${active ? "bg-sage text-primary" : "text-muted hover:bg-background hover:text-ink"}`}>
          <Icon size={18} strokeWidth={1.8} aria-hidden="true" />{label}
        </Link>;
      })}
    </nav>
  );
}
