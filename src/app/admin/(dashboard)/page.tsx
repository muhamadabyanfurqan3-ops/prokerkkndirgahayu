import Link from "next/link";
import { ArrowUpRight, FileText, ImagePlus, MapPinned, Newspaper, Store, Wheat } from "lucide-react";
import { requireAdmin } from "@/lib/admin/authorization";
import { canManageModule } from "@/lib/admin/modules";
import { createClient } from "@/lib/supabase/server";

const cards = [
  { label: "Dusun", table: "dusuns", module: "dusun" as const, icon: MapPinned },
  { label: "Kelompok tani", table: "farmer_groups", module: "kelompok-tani" as const, icon: Wheat },
  { label: "UMKM", table: "umkm", module: "umkm" as const, icon: Store },
  { label: "Berita terbit", table: "news", module: "berita" as const, icon: Newspaper, publishedOnly: true },
];

const recentSources = [
  { table: "news", module: "berita" as const, label: "Berita", href: "/admin/berita", titleKey: "title" },
  { table: "officials", module: "pemerintahan" as const, label: "Pemerintahan", href: "/admin/pemerintahan", titleKey: "full_name" },
  { table: "dusuns", module: "dusun" as const, label: "Wilayah", href: "/admin/dusun", titleKey: "name" },
  { table: "farmer_groups", module: "kelompok-tani" as const, label: "Kelompok tani", href: "/admin/kelompok-tani", titleKey: "name" },
  { table: "umkm", module: "umkm" as const, label: "UMKM", href: "/admin/umkm", titleKey: "business_name" },
  { table: "galleries", module: "galeri" as const, label: "Galeri", href: "/admin/galeri", titleKey: "title" },
];

export default async function AdminDashboardPage() {
  const session = await requireAdmin();
  const client = await createClient();
  const stats = await Promise.all(cards.map(async (card) => {
    if (!canManageModule(session.profile, card.module)) return { ...card, count: null };
    let request = client.from(card.table as keyof import("@/types/database").Database["public"]["Tables"]).select("id", { count: "exact", head: true });
    if (card.publishedOnly) request = request.eq("status" as never, "published" as never);
    const { count, error } = await request;
    return { ...card, count: error ? null : count };
  }));

  const quickActions = [
    { label: "Tulis berita", href: "/admin/berita/new", module: "berita" as const, icon: Newspaper },
    { label: "Tambah UMKM", href: "/admin/umkm/new", module: "umkm" as const, icon: Store },
    { label: "Kelola galeri", href: "/admin/galeri", module: "galeri" as const, icon: ImagePlus },
    { label: "Edit profil desa", href: "/admin/profil", module: "profil" as const, icon: FileText },
  ].filter((action) => canManageModule(session.profile, action.module));

  const recentRows = await Promise.all(recentSources.filter((source) => canManageModule(session.profile, source.module)).map(async (source) => {
    const { data } = await client.from(source.table as keyof import("@/types/database").Database["public"]["Tables"])
      .select("*")
      .order("updated_at", { ascending: false })
      .limit(3);
    return (data ?? []).map((record) => {
      const row = record as Record<string, unknown>;
      const title = row[source.titleKey];
      return {
        title: typeof title === "string" && title ? title : "Konten tanpa judul",
        label: source.label,
        href: `${source.href}/${String(row.id)}`,
        updatedAt: typeof row.updated_at === "string" ? row.updated_at : "",
      };
    });
  }));
  const recentUpdates = recentRows.flat().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);

  return (
    <div className="space-y-9">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">Ringkasan pengelolaan</p>
        <h1 className="font-heading mt-2 text-3xl font-semibold tracking-[-0.035em] text-ink">Dashboard Desa</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Ringkasan ini dihitung dari data yang dapat diakses oleh akun Anda.</p>
      </div>

      <section aria-label="Statistik data desa" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, count, icon: Icon }) => <article key={label} className="rounded-xl border border-border bg-white p-5">
          <span className="flex size-10 items-center justify-center rounded-lg bg-sage text-primary"><Icon size={19} aria-hidden="true" /></span>
          <p className="mt-5 text-sm text-muted">Jumlah {label.toLowerCase()}</p>
          <p className="font-heading mt-1 text-3xl font-semibold tabular-nums text-ink">{count === null ? "—" : new Intl.NumberFormat("id-ID").format(count)}</p>
        </article>)}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border border-border bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div><h2 className="font-heading text-lg font-semibold text-ink">Akses cepat</h2><p className="mt-1 text-sm text-muted">Langsung menuju pengelolaan konten.</p></div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {quickActions.map(({ label, href, icon: Icon }) => <Link key={href} href={href} className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border px-3 text-sm font-medium text-ink transition-colors hover:border-primary/30 hover:bg-sage/50">
              <span className="flex items-center gap-2.5"><Icon size={17} className="text-primary" aria-hidden="true" />{label}</span><ArrowUpRight size={16} className="text-muted" aria-hidden="true" />
            </Link>)}
          </div>
        </div>

        <aside className="rounded-xl border border-border bg-sage/60 p-5 sm:p-6">
          <h2 className="font-heading text-lg font-semibold text-ink">Sebelum menerbitkan</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Pastikan informasi sudah diperiksa oleh pihak desa dan foto memiliki izin untuk ditampilkan kepada publik.</p>
          <Link href="/" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-primary hover:bg-white/70">Lihat website publik <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </aside>
      </section>

      <section aria-labelledby="recent-updates-heading" className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div><h2 id="recent-updates-heading" className="font-heading text-lg font-semibold text-ink">Pembaruan terbaru</h2><p className="mt-1 text-sm text-muted">Konten terakhir diperbarui di modul yang dapat Anda kelola.</p></div>
        </div>
        {recentUpdates.length === 0 ? <p className="mt-5 rounded-lg bg-background px-4 py-5 text-sm text-muted">Belum ada konten yang diperbarui.</p> : <ul className="mt-4 divide-y divide-border">
          {recentUpdates.map((item) => <li key={`${item.href}-${item.updatedAt}`} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3 first:pt-1 last:pb-0">
            <div className="min-w-0"><p className="truncate text-sm font-medium text-ink">{item.title}</p><p className="mt-1 text-xs text-muted">{item.label}</p></div>
            <div className="flex shrink-0 items-center gap-3"><time dateTime={item.updatedAt} className="text-xs text-muted">{item.updatedAt ? new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(item.updatedAt)) : ""}</time><Link href={item.href} className="inline-flex min-h-9 items-center rounded-md px-2 text-xs font-semibold text-primary hover:bg-sage">Kelola</Link></div>
          </li>)}
        </ul>}
      </section>
    </div>
  );
}
