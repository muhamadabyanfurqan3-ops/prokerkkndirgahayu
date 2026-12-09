import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp, FileQuestion, Info } from "lucide-react";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="hover:text-primary" href="/">Beranda</Link></li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-border">/</span>
            {item.href ? <Link className="hover:text-primary" href={item.href}>{item.label}</Link> : <span aria-current="page" className="text-ink">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, description, breadcrumbs }: { title: string; description: string; breadcrumbs: BreadcrumbItem[] }) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="container-page py-8 sm:py-10">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-heading max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-primary sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">{description}</p>
      </div>
    </header>
  );
}

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: { label: string; href: string } }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary">{eyebrow}</p>}
        <h2 className="font-heading text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[28px]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-muted">{description}</p>}
      </div>
      {action && <Link href={action.href} className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover">{action.label}<ArrowRight size={16} aria-hidden="true" /></Link>}
    </div>
  );
}

export function EmptyState({ title = "Informasi belum tersedia", description = "Informasi ini akan ditampilkan setelah diterima dan diverifikasi bersama pemerintah desa.", icon = "info" }: { title?: string; description?: string; icon?: "info" | "book" | "question" }) {
  const Icon = icon === "book" ? BookOpen : icon === "question" ? FileQuestion : Info;
  return (
    <div className="rounded-xl border border-dashed border-border bg-surface px-5 py-8 text-center sm:px-8 sm:py-10">
      <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-sage text-primary"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
      <h3 className="font-heading mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}

export function LinkCard({ eyebrow, title, description, href }: { eyebrow: string; title: string; description: string; href: string }) {
  return (
    <Link href={href} className="group flex min-h-40 flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-secondary/40 hover:bg-white sm:p-6">
      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">{eyebrow}</span>
      <span className="font-heading mt-3 text-lg font-semibold text-ink">{title}</span>
      <span className="mt-2 text-sm leading-6 text-muted">{description}</span>
      <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-primary">Lihat bagian<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
    </Link>
  );
}

export function AvailabilityNote({ children }: { children: React.ReactNode }) {
  return <p className="flex items-start gap-3 rounded-lg border border-border bg-sage/60 p-4 text-sm leading-6 text-ink/80"><CircleHelp size={18} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" /><span>{children}</span></p>;
}
