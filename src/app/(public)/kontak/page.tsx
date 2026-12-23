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
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-3xl bg-[#153f2d] p-7 text-white shadow-[0_18px_45px_rgba(21,63,45,0.12)] sm:p-9">
            <span className="flex size-12 items-center justify-center rounded-full bg-white/10 text-[#d8e6d1]"><MapPin size={21} aria-hidden="true" /></span>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d8e6d1]">Kunjungi kami</p>
            <h2 className="font-heading mt-2 text-2xl font-semibold tracking-[-0.03em] text-white">Lokasi kantor desa</h2>
            <p className="mt-3 text-sm leading-7 text-white/75">{profile?.officeAddress ?? "Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, Indonesia."}</p>
            {profile?.officePhone && <p className="mt-4 text-sm text-white/80">Telepon: {profile.officePhone}</p>}
            {profile?.officialWhatsapp && <p className="mt-2 text-sm text-white/80">WhatsApp resmi: {profile.officialWhatsapp}</p>}
            {profile?.officeHours && <p className="mt-2 text-sm text-white/80">Jam pelayanan: {profile.officeHours}</p>}
            {!profile?.officeAddress && !profile?.officePhone && !profile?.officialWhatsapp && !profile?.officeHours && <AvailabilityNote>Alamat kantor, nomor telepon, WhatsApp, dan jam pelayanan akan ditambahkan setelah dikonfirmasi melalui kanal resmi desa.</AvailabilityNote>}
          </section>
          <section className="relative flex min-h-72 flex-col justify-center overflow-hidden rounded-3xl border border-[#dce5dc] bg-[#edf2eb] p-7 text-center sm:min-h-96 sm:p-10">
            <div className="absolute inset-x-0 top-0 h-2 bg-[#c6a45b]" />
            <MapPin size={25} className="mx-auto text-secondary" aria-hidden="true" />
            <h2 className="font-heading mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#183d2c]">{profile?.mapUrl || (profile?.latitude && profile?.longitude) ? "Lokasi Desa Dirgahayu" : "Peta lokasi belum tersedia"}</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">{profile?.latitude && profile?.longitude ? `Koordinat: ${profile.latitude.toString()}, ${profile.longitude.toString()}` : "Peta akan ditampilkan setelah titik koordinat atau lokasi Google Maps resmi desa diverifikasi."}</p>
            {profile?.mapUrl && <Link href={profile.mapUrl} target="_blank" rel="noreferrer" className="mx-auto mt-5 inline-flex min-h-11 items-center rounded-full bg-[#153f2d] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#245b40]">Buka petunjuk Google Maps</Link>}
          </section>
        </div>
      </div>
    </>
  );
}
