import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { DeleteRecord } from "../components/delete-record";
import { canAccessAdminModule } from "@/lib/admin/authorization";
import { prisma } from "@/lib/prisma";
import { getDelegate, serializeRecords, toCamelCase } from "@/lib/admin/database";
import { adminModules, isAdminModule } from "@/lib/admin/modules";

type PageProps = {
  params: Promise<{ module: string }>;
  searchParams: Promise<{ q?: string; page?: string; status?: string }>;
};

function renderCell(value: unknown) {
  if (typeof value === "boolean") return value ? "Ya" : "Tidak";
  if (value === "draft") return "Draft";
  if (value === "published") return "Terbit";
  if (value === "archived") return "Arsip";
  if (value === "super_admin") return "Super Admin";
  if (value === "admin_desa") return "Admin Desa";
  if (value === "editor") return "Editor";
  if (value === "phone") return "Telepon";
  if (value === "whatsapp") return "WhatsApp";
  if (typeof value === "string" && value.length > 10 && !Number.isNaN(Date.parse(value)) && value.includes("T")) {
    return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(value));
  }
  if (typeof value === "number") return new Intl.NumberFormat("id-ID").format(value);
  if (value && typeof value === "object") return JSON.stringify(value);
  return typeof value === "string" && value ? value : "—";
}

function PaginationLink({ href, disabled, children }: { href: string; disabled: boolean; children: string }) {
  const className = "inline-flex min-h-10 items-center rounded-lg border border-border px-3 text-sm";
  return disabled
    ? <span aria-disabled="true" className={`${className} opacity-50`}>{children}</span>
    : <Link href={href} className={`${className} hover:bg-white`}>{children}</Link>;
}

export default async function AdminModulePage({ params, searchParams }: PageProps) {
  const [{ module: rawModule }, query] = await Promise.all([params, searchParams]);
  if (!isAdminModule(rawModule)) notFound();
  const moduleSlug = rawModule;
  if (!(await canAccessAdminModule(moduleSlug))) notFound();

  const definition = adminModules[moduleSlug];
  const page = Math.max(1, Math.min(10000, Number.parseInt(query.page || "1", 10) || 1));
  const search = (query.q || "").trim().slice(0, 100);
  const status = definition.content && ["draft", "published", "archived"].includes(query.status || "") ? query.status : "";
  const where: Record<string, unknown> = {};
  if (search && definition.searchColumn) where[toCamelCase(definition.searchColumn)] = { contains: search.replace(/[,%()]/g, " "), mode: "insensitive" };
  if (status) where.status = status;
  const delegate = getDelegate(moduleSlug);
  let rows: Record<string, unknown>[] = [];
  let count = 0;
  let error = false;
  try {
    const [data, total] = await Promise.all([
      delegate.findMany({ where, orderBy: { [moduleSlug === "kelompok-komoditas" ? "createdAt" : "updatedAt"]: "desc" }, skip: (page - 1) * 20, take: 20 }),
      delegate.count({ where }),
    ]);
    rows = serializeRecords(data);
    count = total;
  } catch {
    error = true;
  }
  const relationLabels = new Map<string, string>();
  const referencedIds = [...new Set(rows.map((row) => {
    if (moduleSlug === "kontak-kelompok-tani") return row.farmer_group_id;
    if (moduleSlug === "kelompok-komoditas") return row.farmer_group_id;
    if (["pemilik-umkm", "kontak-umkm"].includes(moduleSlug)) return row.umkm_id;
    return null;
  }).filter((id): id is string => typeof id === "string"))];
  if (referencedIds.length && moduleSlug === "kontak-kelompok-tani") {
    const related = await prisma.farmerGroup.findMany({ where: { id: { in: referencedIds } }, select: { id: true, name: true } });
    for (const item of related) relationLabels.set(`farmer_group_id:${item.id}`, item.name);
  }
  if (referencedIds.length && moduleSlug === "kelompok-komoditas") {
    const related = await prisma.farmerGroup.findMany({ where: { id: { in: referencedIds } }, select: { id: true, name: true } });
    for (const item of related) relationLabels.set(`farmer_group_id:${item.id}`, item.name);
  }
  if (rows.length && moduleSlug === "kelompok-komoditas") {
    const ids = rows.map((row) => row.commodity_id).filter((id): id is string => typeof id === "string");
    const related = await prisma.commodity.findMany({ where: { id: { in: ids } }, select: { id: true, name: true } });
    for (const item of related) relationLabels.set(`commodity_id:${item.id}`, item.name);
  }
  if (referencedIds.length && ["pemilik-umkm", "kontak-umkm"].includes(moduleSlug)) {
    const related = await prisma.umkm.findMany({ where: { id: { in: referencedIds } }, select: { id: true, businessName: true } });
    for (const item of related) relationLabels.set(`umkm_id:${item.id}`, item.businessName);
  }
  const pages = Math.max(1, Math.ceil((count ?? 0) / 20));

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">CMS Desa Dirgahayu</p>
          <h1 className="font-heading mt-2 text-3xl font-semibold tracking-[-0.035em] text-ink">{definition.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{definition.description}</p>
        </div>
        <Link href={`/admin/${moduleSlug}/new`} className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover sm:self-auto"><Plus size={17} aria-hidden="true" />Tambah data</Link>
      </div>

      <form className="flex max-w-xl gap-2" role="search">
        <label htmlFor="admin-search" className="sr-only">Cari {definition.title.toLowerCase()}</label>
        <div className="relative min-w-0 flex-1">
          <Search size={16} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input id="admin-search" name="q" defaultValue={search} placeholder={`Cari ${definition.title.toLowerCase()}…`} className="min-h-11 w-full rounded-lg border border-border bg-white pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
        </div>
        {definition.content && <div>
          <label htmlFor="admin-status" className="sr-only">Filter status publikasi</label>
          <select id="admin-status" name="status" defaultValue={status} className="min-h-11 rounded-lg border border-border bg-white px-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15">
            <option value="">Semua status</option><option value="draft">Draft</option><option value="published">Terbit</option><option value="archived">Arsip</option>
          </select>
        </div>}
        <button className="min-h-11 rounded-lg border border-border bg-white px-4 text-sm font-medium text-ink hover:bg-background">Cari</button>
      </form>

      {error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-900">Data belum dapat dimuat. Pastikan migrasi lokal sudah diterapkan dan peran akun memiliki izin.</div>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-white px-6 py-12 text-center">
          <h2 className="font-heading text-lg font-semibold text-ink">{search ? "Data tidak ditemukan" : "Belum ada data"}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{search ? "Coba kata kunci yang berbeda." : "Tambahkan data yang sudah diverifikasi agar dapat dikelola di sini."}</p>
          {!search && <Link href={`/admin/${moduleSlug}/new`} className="mt-5 inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold text-primary hover:bg-sage">Tambah data pertama</Link>}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border border-border bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="bg-background text-xs font-semibold uppercase tracking-wide text-muted"><tr>
                  {definition.columns.map((column) => <th key={column.key} scope="col" className="px-4 py-3">{column.label}</th>)}
                  <th scope="col" className="px-4 py-3">Tindakan</th>
                </tr></thead>
                <tbody className="divide-y divide-border">
                  {rows.map((row) => {
                    const id = moduleSlug === "kelompok-komoditas"
                      ? `${String(row.farmer_group_id)}|${String(row.commodity_id)}`
                      : String(row[definition.primaryKey] ?? "");
                    const editHref = moduleSlug === "kelompok-komoditas" ? null : `/admin/${moduleSlug}/${encodeURIComponent(id)}`;
                    return <tr key={id} className="align-middle hover:bg-background/70">
                      {definition.columns.map((column) => <td key={column.key} className="max-w-[320px] truncate px-4 py-3.5 text-ink">{relationLabels.get(`${column.key}:${String(row[column.key])}`) ?? renderCell(row[column.key])}</td>)}
                      <td className="px-4 py-2"><div className="flex items-center gap-1">
                        {editHref && <Link href={editHref} className="inline-flex min-h-9 items-center rounded-md px-2 text-xs font-medium text-primary hover:bg-sage">Ubah</Link>}
                        <DeleteRecord module={moduleSlug} recordId={id} />
                      </div></td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm text-muted">
            <p>{count ?? rows.length} data · Halaman {page} dari {pages}</p>
            <div className="flex gap-2">
              <PaginationLink disabled={page <= 1} href={`?${new URLSearchParams({ ...(search ? { q: search } : {}), ...(status ? { status } : {}), page: String(Math.max(1, page - 1)) })}`}>Sebelumnya</PaginationLink>
              <PaginationLink disabled={page >= pages} href={`?${new URLSearchParams({ ...(search ? { q: search } : {}), ...(status ? { status } : {}), page: String(Math.min(pages, page + 1)) })}`}>Berikutnya</PaginationLink>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
