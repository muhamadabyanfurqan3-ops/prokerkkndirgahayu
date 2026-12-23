import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CircleHelp, FileQuestion, Info } from "lucide-react";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/65">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="transition-colors hover:text-white" href="/">Beranda</Link></li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-white/35">/</span>
            {item.href ? <Link className="transition-colors hover:text-white" href={item.href}>{item.label}</Link> : <span aria-current="page" className="font-medium text-white">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, description, breadcrumbs }: { title: string; description: string; breadcrumbs: BreadcrumbItem[] }) {
  return (
    <header className="relative isolate overflow-hidden bg-[#153f2d] text-white">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] md:block">
        <Image src="/images/IMG_0014.JPG.jpeg" alt="Lanskap alam Desa Dirgahayu" fill priority={false} sizes="(max-width: 768px) 0vw, 58vw" className="object-cover opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#153f2d] via-[#153f2d]/70 to-[#153f2d]/10" />
      </div>
      <div className="container-page relative py-10 sm:py-14 lg:py-20">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#d2dfc9]">Desa Dirgahayu · Kecamatan Kadipaten</p>
        <h1 className="font-heading max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">{description}</p>
        <div className="mt-8 h-px w-20 bg-[#c6a45b]" />
      </div>
    </header>
  );
}

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: { label: string; href: string } }) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>}
        <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#183d2c] sm:text-4xl">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-muted">{description}</p>}
      </div>
      {action && <Link href={action.href} className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover">{action.label}<ArrowRight size={16} aria-hidden="true" /></Link>}
    </div>
  );
}

export function EmptyState({ title = "Informasi belum tersedia", description = "Informasi ini akan ditampilkan setelah diterima dan diverifikasi bersama pemerintah desa.", icon = "info" }: { title?: string; description?: string; icon?: "info" | "book" | "question" }) {
  const Icon = icon === "book" ? BookOpen : icon === "question" ? FileQuestion : Info;
  return (
    <div className="rounded-3xl border border-dashed border-[#cbd7cb] bg-[#eef2eb] px-5 py-10 text-center sm:px-8 sm:py-14">
      <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-sage text-primary"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
      <h3 className="font-heading mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}

export function LinkCard({ eyebrow, title, description, href }: { eyebrow: string; title: string; description: string; href: string }) {
  return (
    <Link href={href} className="group flex min-h-52 flex-col rounded-2xl border border-[#dce5dc] bg-white p-6 shadow-[0_8px_30px_rgba(21,63,45,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9bb59f] hover:shadow-[0_18px_45px_rgba(21,63,45,0.10)] sm:p-7">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary">{eyebrow}</span>
      <span className="font-heading mt-3 text-xl font-semibold tracking-[-0.025em] text-[#183d2c]">{title}</span>
      <span className="mt-2 text-sm leading-6 text-muted">{description}</span>
      <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-primary">Lihat bagian<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
    </Link>
  );
}

export function AvailabilityNote({ children }: { children: React.ReactNode }) {
  return <p className="flex items-start gap-3 rounded-lg border border-border bg-sage/60 p-4 text-sm leading-6 text-ink/80"><CircleHelp size={18} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" /><span>{children}</span></p>;
}
