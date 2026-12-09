import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, LayoutDashboard, Map, Settings2, Store, Users } from "lucide-react";
import { VillageBrand } from "@/components/brand/village-brand";
import { requireAdmin } from "@/lib/admin/authorization";
import { signOutAction } from "@/app/admin/actions";

const adminLinks = [
  { label: "Ringkasan", href: "/admin", icon: LayoutDashboard },
  { label: "Profil Desa", href: "/admin/profil", icon: FileText },
  { label: "Pemerintahan", href: "/admin/pemerintahan", icon: Users },
  { label: "Wilayah", href: "/admin/dusun", icon: Map },
  { label: "UMKM", href: "/admin/umkm", icon: Store },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: Settings2 },
];

const roleLabels = { super_admin: "Super Admin", admin_desa: "Admin Desa", editor: "Editor" } as const;

export default async function AdminDashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { profile } = await requireAdmin();

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-border bg-surface lg:flex lg:min-h-screen lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex h-[76px] items-center border-b border-border px-5">
          <Link href="/admin" aria-label="Dashboard Desa Dirgahayu"><VillageBrand /></Link>
        </div>
        <div className="px-5 pt-6"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Area pengelolaan</p></div>
        <nav aria-label="Navigasi dashboard" className="flex gap-1 overflow-x-auto px-3 py-3 lg:flex-col lg:overflow-visible">
          {adminLinks.map(({ label, href, icon: Icon }, index) => (
            <Link key={href} href={href} aria-current={index === 0 ? "page" : undefined} className={`flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${index === 0 ? "bg-sage text-primary" : "text-muted hover:bg-background hover:text-ink"}`}>
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />{label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto hidden border-t border-border p-4 lg:block">
          <Link href="/" className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm text-muted hover:bg-background hover:text-primary"><ArrowLeft size={16} aria-hidden="true" />Lihat website publik</Link>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-border bg-surface px-5 sm:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{profile.full_name || "Akun Admin"}</p>
            <p className="mt-0.5 text-xs text-muted">{roleLabels[profile.role]}</p>
          </div>
          <form action={signOutAction}>
            <button type="submit" className="min-h-10 rounded-lg border border-border px-3 text-sm font-medium text-ink hover:bg-background">Keluar</button>
          </form>
        </header>
        <main className="mx-auto w-full max-w-[1200px] p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
