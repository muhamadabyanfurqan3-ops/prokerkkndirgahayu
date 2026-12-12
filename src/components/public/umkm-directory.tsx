"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { EmptyState } from "@/components/public/page-elements";

export type UmkmDirectoryItem = {
  slug: string;
  name: string;
  category: string;
  dusun: string;
  summary: string;
};

const itemsPerPage = 6;

export function UmkmDirectory({ entries }: { entries: UmkmDirectoryItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [dusun, setDusun] = useState("");
  const [page, setPage] = useState(1);

  const categories = useMemo(() => Array.from(new Set(entries.map((item) => item.category))).sort(), [entries]);
  const dusuns = useMemo(() => Array.from(new Set(entries.map((item) => item.dusun))).sort(), [entries]);
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
    return entries.filter((item) => {
      const matchesQuery = !normalizedQuery || `${item.name} ${item.category} ${item.dusun} ${item.summary}`.toLocaleLowerCase("id-ID").includes(normalizedQuery);
      return matchesQuery && (!category || item.category === category) && (!dusun || item.dusun === dusun);
    });
  }, [entries, query, category, dusun]);

  const pageCount = Math.max(1, Math.ceil(results.length / itemsPerPage));
  const visibleItems = results.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const controlsDisabled = entries.length === 0;

  function resetPage(action: () => void) {
    action();
    setPage(1);
  }

  return (
    <div>
      <div className="mb-6 grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-[1fr_190px_190px] sm:p-5">
        <div>
          <label htmlFor="umkm-search" className="mb-1.5 block text-xs font-semibold text-ink">Cari usaha</label>
          <input id="umkm-search" value={query} onChange={(event) => resetPage(() => setQuery(event.target.value))} disabled={controlsDisabled} placeholder="Nama atau produk" className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink placeholder:text-muted/70 disabled:cursor-not-allowed disabled:bg-background" />
        </div>
        <div>
          <label htmlFor="umkm-category" className="mb-1.5 block text-xs font-semibold text-ink">Kategori</label>
          <select id="umkm-category" value={category} onChange={(event) => resetPage(() => setCategory(event.target.value))} disabled={controlsDisabled} className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink disabled:cursor-not-allowed disabled:bg-background">
            <option value="">Semua kategori</option>
            {categories.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="umkm-dusun" className="mb-1.5 block text-xs font-semibold text-ink">Dusun</label>
          <select id="umkm-dusun" value={dusun} onChange={(event) => resetPage(() => setDusun(event.target.value))} disabled={controlsDisabled} className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink disabled:cursor-not-allowed disabled:bg-background">
            <option value="">Semua dusun</option>
            {dusuns.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <EmptyState title={entries.length === 0 ? "Direktori UMKM belum tersedia" : "Usaha tidak ditemukan"} description={entries.length === 0 ? "Pencarian dan filter akan aktif setelah data UMKM terverifikasi dan disetujui pemiliknya untuk dipublikasikan." : "Coba ubah kata kunci atau pilihan filter."} />
      ) : (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <li key={item.slug} className="rounded-xl border border-border bg-surface transition-colors hover:border-secondary/40 hover:bg-white">
                <Link href={`/umkm/${item.slug}`} className="block h-full p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">{item.category}</p>
                <h2 className="font-heading mt-3 text-lg font-semibold text-ink">{item.name}</h2>
                <p className="mt-1 text-xs text-muted">{item.dusun}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          {results.length > itemsPerPage && (
            <nav aria-label="Halaman direktori UMKM" className="mt-6 flex items-center justify-between">
              <button type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)} className="min-h-10 rounded-lg border border-border bg-surface px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50">Sebelumnya</button>
              <span aria-live="polite" className="text-sm text-muted">Halaman {page} dari {pageCount}</span>
              <button type="button" disabled={page >= pageCount} onClick={() => setPage((current) => current + 1)} className="min-h-10 rounded-lg border border-border bg-surface px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50">Berikutnya</button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
