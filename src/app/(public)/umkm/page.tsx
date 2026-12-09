import type { Metadata } from "next";
import { PageHeader } from "@/components/public/page-elements";
import { UmkmDirectory } from "@/components/public/umkm-directory";

export const metadata: Metadata = { title: "UMKM Desa", description: "Direktori UMKM Desa Dirgahayu." };
export default function UmkmPage() {
  return <>
    <PageHeader title="UMKM Desa" description="Direktori usaha dan produk lokal Desa Dirgahayu." breadcrumbs={[{ label: "UMKM" }]} />
    <div className="container-page py-10 sm:py-14">
      <UmkmDirectory entries={[]} />
    </div>
  </>;
}
