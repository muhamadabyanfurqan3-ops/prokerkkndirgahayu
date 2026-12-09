import { FileText, ShieldCheck } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">Area pengelolaan</p>
      <h1 className="font-heading mt-2 text-3xl font-semibold tracking-[-0.035em] text-ink">Dashboard Desa</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Akun Anda telah terautentikasi. Ringkasan data dan pengelolaan konten akan hadir pada Phase 4.</p>
      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <span className="flex size-10 items-center justify-center rounded-lg bg-sage text-primary"><ShieldCheck size={19} aria-hidden="true" /></span>
          <h2 className="font-heading mt-4 text-base font-semibold text-ink">Akses berbasis peran</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Akses dashboard diperiksa di server dan dibatasi kembali oleh kebijakan database.</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <span className="flex size-10 items-center justify-center rounded-lg bg-sage text-primary"><FileText size={19} aria-hidden="true" /></span>
          <h2 className="font-heading mt-4 text-base font-semibold text-ink">Konten tetap terkontrol</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Konten publik hanya dapat dibaca setelah berstatus terbit.</p>
        </div>
      </section>
    </div>
  );
}
