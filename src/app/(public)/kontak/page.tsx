import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { PageHeader, AvailabilityNote } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Kontak & Lokasi", description: "Informasi lokasi dan kontak resmi Desa Dirgahayu." };
export default async function KontakPage() {
  const profile = await getPublishedVillageProfile();
  return (
    <>
      <PageHeader title="Kontak & Lokasi" description="Informasi lokasi dan kanal resmi Pemerintah Desa Dirgahayu." breadcrumbs={[{ label: "Kontak" }]} />
      <div className="container-page py-10 sm:py-14">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-xl border border-border bg-surface p-5 sm:p-7">
            <span className="flex size-11 items-center justify-center rounded-lg bg-sage text-primary"><MapPin size={20} aria-hidden="true" /></span>
            <h2 className="font-heading mt-4 text-lg font-semibold text-ink">Lokasi administratif</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{profile?.officeAddress ?? "Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, Indonesia."}</p>
            {profile?.officePhone && <p className="mt-3 text-sm text-muted">Telepon: {profile.officePhone}</p>}
            {profile?.officialWhatsapp && <p className="mt-1 text-sm text-muted">WhatsApp resmi: {profile.officialWhatsapp}</p>}
            {profile?.officeHours && <p className="mt-1 text-sm text-muted">Jam pelayanan: {profile.officeHours}</p>}
            {!profile?.officeAddress && !profile?.officePhone && !profile?.officialWhatsapp && !profile?.officeHours && <AvailabilityNote>Alamat kantor, nomor telepon, WhatsApp, dan jam pelayanan akan ditambahkan setelah dikonfirmasi melalui kanal resmi desa.</AvailabilityNote>}
          </section>
          <section className="flex min-h-64 flex-col justify-center rounded-xl border border-dashed border-border bg-sage/45 p-6 text-center sm:min-h-80 sm:p-10">
            <MapPin size={22} className="mx-auto text-secondary" aria-hidden="true" />
            <h2 className="font-heading mt-3 text-lg font-semibold text-ink">{profile?.mapUrl || (profile?.latitude && profile?.longitude) ? "Lokasi Desa Dirgahayu" : "Peta lokasi belum tersedia"}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{profile?.latitude && profile?.longitude ? `Koordinat: ${profile.latitude.toString()}, ${profile.longitude.toString()}` : "Peta akan ditampilkan setelah titik koordinat atau lokasi Google Maps resmi desa diverifikasi."}</p>
            {profile?.mapUrl && <Link href={profile.mapUrl} target="_blank" rel="noreferrer" className="mx-auto mt-4 inline-flex min-h-10 items-center rounded-lg border border-border bg-white px-4 text-sm font-semibold text-primary hover:bg-sage">Buka petunjuk Google Maps</Link>}
          </section>
        </div>
      </div>
    </>
  );
}
