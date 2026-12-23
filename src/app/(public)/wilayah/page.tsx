import type { Metadata } from "next";
import { PageHeader } from "@/components/public/page-elements";
import { DusunDirectory } from "@/components/public/dusun-directory";
import { getPublishedDusuns } from "@/services/public-content";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Wilayah & Dusun", description: "Informasi wilayah dan dusun di Desa Dirgahayu." };
export default async function WilayahPage() {
  const [dusuns, profile] = await Promise.all([getPublishedDusuns(), getPublishedVillageProfile()]);
  return <>
    <PageHeader title="Wilayah & Dusun" description="Kenali enam dusun di Desa Dirgahayu beserta punduh yang telah diinformasikan." breadcrumbs={[{ label: "Wilayah" }]} />
    <div className="container-page py-12 sm:py-16">
      <div className="mb-9 max-w-2xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">Kenali lingkungan</p>
        <h2 className="font-heading mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#183d2c] sm:text-4xl">Enam dusun, satu desa yang saling terhubung.</h2>
        <p className="mt-3 text-sm leading-7 text-muted">Jelajahi informasi wilayah dan punduh setiap dusun di Desa Dirgahayu.</p>
      </div>
      {profile && <dl className="mb-8 grid max-w-2xl grid-cols-3 gap-3">{[{ label: "Kedusunan", value: dusuns.length }, { label: "RW", value: profile.rwTotal }, { label: "RT", value: profile.rtTotal }].map((item) => <div className="rounded-xl border border-border bg-surface p-4" key={item.label}><dd className="text-2xl font-semibold text-primary">{item.value}</dd><dt className="mt-1 text-xs text-muted">{item.label}</dt></div>)}</dl>}
      <DusunDirectory dusuns={dusuns} />
    </div>
  </>;
}
