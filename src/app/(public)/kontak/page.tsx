import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageHeader, AvailabilityNote } from "@/components/public/page-elements";

export const metadata: Metadata = { title: "Kontak & Lokasi", description: "Informasi lokasi dan kontak resmi Desa Dirgahayu." };
export default function KontakPage() {
  return (
    <>
      <PageHeader title="Kontak & Lokasi" description="Informasi lokasi dan kanal resmi Pemerintah Desa Dirgahayu." breadcrumbs={[{ label: "Kontak" }]} />
      <div className="container-page py-10 sm:py-14">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-xl border border-border bg-surface p-5 sm:p-7">
            <span className="flex size-11 items-center justify-center rounded-lg bg-sage text-primary"><MapPin size={20} aria-hidden="true" /></span>
            <h2 className="font-heading mt-4 text-lg font-semibold text-ink">Lokasi administratif</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, Indonesia.</p>
            <AvailabilityNote>Alamat kantor, nomor telepon, WhatsApp, dan jam pelayanan akan ditambahkan setelah dikonfirmasi melalui kanal resmi desa.</AvailabilityNote>
          </section>
          <section className="flex min-h-64 flex-col justify-center rounded-xl border border-dashed border-border bg-sage/45 p-6 text-center sm:min-h-80 sm:p-10">
            <MapPin size={22} className="mx-auto text-secondary" aria-hidden="true" />
            <h2 className="font-heading mt-3 text-lg font-semibold text-ink">Peta lokasi belum tersedia</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">Peta akan ditampilkan setelah titik koordinat atau lokasi Google Maps resmi desa diverifikasi.</p>
          </section>
        </div>
      </div>
    </>
  );
}
