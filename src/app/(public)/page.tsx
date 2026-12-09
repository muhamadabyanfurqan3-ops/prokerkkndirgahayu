import { ArrowRight, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <div className="container-page py-14 sm:py-20 lg:py-28">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-12 shadow-[0_18px_60px_-44px_rgba(23,75,53,0.38)] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="absolute -right-16 -top-20 size-72 rounded-full border-[36px] border-sage/70" aria-hidden="true" />
        <div className="absolute -right-7 top-20 hidden h-48 w-48 rounded-full bg-sage/60 lg:block" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">
            <ShieldCheck size={15} aria-hidden="true" /> PORTAL INFORMASI DESA
          </p>
          <h1 className="font-heading mt-6 max-w-2xl text-4xl font-semibold leading-[1.14] tracking-[-0.045em] text-primary sm:text-5xl lg:text-[56px]">
            Selamat Datang di Desa Dirgahayu
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Mengenal lebih dekat pemerintahan, masyarakat, dan potensi Desa Dirgahayu.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-lg bg-sage px-4 py-3 text-sm font-medium text-primary">
            Portal sedang disiapkan. Informasi desa akan diterbitkan setelah terverifikasi.
            <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
          </div>
          <div className="mt-7 flex items-center gap-2 text-sm text-muted">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat
          </div>
        </div>
      </section>
    </div>
  );
}
