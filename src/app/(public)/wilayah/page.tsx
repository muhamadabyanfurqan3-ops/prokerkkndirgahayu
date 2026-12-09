import type { Metadata } from "next";
import { PageHeader } from "@/components/public/page-elements";
import { DusunDirectory } from "@/components/public/dusun-directory";

export const metadata: Metadata = { title: "Wilayah & Dusun", description: "Informasi wilayah dan dusun di Desa Dirgahayu." };
export default function WilayahPage() {
  return <>
    <PageHeader title="Wilayah & Dusun" description="Kenali enam dusun di Desa Dirgahayu beserta punduh yang telah diinformasikan." breadcrumbs={[{ label: "Wilayah" }]} />
    <div className="container-page py-10 sm:py-14">
      <DusunDirectory />
    </div>
  </>;
}
