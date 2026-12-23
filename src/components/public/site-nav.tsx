"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { VillageBrand } from "@/components/brand/village-brand";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Profil Desa", href: "/profil" },
  { label: "Wilayah", href: "/wilayah" },
  { label: "Potensi Desa", href: "/pertanian" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/pertanian") return pathname.startsWith("/pertanian") || pathname.startsWith("/umkm");
    if (href === "/kontak") return pathname === "/kontak";
    if (href === "/galeri") return pathname.startsWith("/galeri");
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="container-page flex min-h-[76px] items-center justify-between gap-4">
        <Link href="/" aria-label="Desa Dirgahayu, beranda" onClick={() => setOpen(false)}>
          <VillageBrand />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center lg:flex">
          <div className="flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`inline-flex items-center whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition-colors hover:bg-sage hover:text-primary ${
                  isActive(item.href) ? "bg-sage text-primary" : "text-ink/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="ml-3 flex items-center gap-4">
            <span className="h-5 w-px bg-ink/15" aria-hidden="true" />
            <Link
              href="/kontak"
              aria-current={isActive("/kontak") ? "page" : undefined}
              style={{ color: "#ffffff" }}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2 text-[13px] font-semibold !text-white shadow-sm transition-all hover:bg-primary/90 ${
                isActive("/kontak") ? "ring-2 ring-primary/30 ring-offset-2" : ""
              }`}
            >
              <span>Kontak</span>
              <Phone size={14} className="shrink-0" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </nav>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-lg border border-border text-primary hover:bg-sage lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Navigasi utama" className="border-t border-border bg-surface px-5 py-3 lg:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`inline-flex min-h-12 w-full items-center whitespace-nowrap rounded-lg px-3 text-sm font-medium ${
                  isActive(item.href) ? "bg-sage text-primary" : "text-ink/80 hover:bg-sage"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-2 border-t border-border pt-3">
              <Link
                href="/kontak"
                aria-current={isActive("/kontak") ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={{ color: "#ffffff" }}
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 text-sm font-semibold !text-white shadow-sm transition-all hover:bg-primary/90 ${
                  isActive("/kontak") ? "ring-2 ring-primary/30 ring-offset-2" : ""
                }`}
              >
                <span>Kontak</span>
                <Phone size={15} className="shrink-0" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
