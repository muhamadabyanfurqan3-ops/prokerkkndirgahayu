import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PublicNotFound() {
  return (
    <div className="container-page flex min-h-[52vh] items-center justify-center py-14">
      <div className="max-w-lg text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">Halaman tidak ditemukan</p>
        <h1 className="font-heading mt-3 text-3xl font-semibold tracking-[-0.04em] text-primary">Informasi yang dicari belum tersedia</h1>
        <p className="mt-3 text-sm leading-6 text-muted">Tautan mungkin berubah atau informasi tersebut belum dipublikasikan.</p>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover"><ArrowLeft size={16} aria-hidden="true" />Kembali ke beranda</Link>
      </div>
    </div>
  );
}
