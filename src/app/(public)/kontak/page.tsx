import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/public/page-elements";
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
            {profile?.officePhone && <a href={`tel:${profile.officePhone.replace(/[^+\d]/g, "")}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#e6c773]"><Phone size={15} aria-hidden="true" />Sekretaris Desa (Ibu Dewi): {profile.officePhone}</a>}
            {profile?.officialWhatsapp && <p className="mt-2 text-sm text-white/80">WhatsApp resmi: {profile.officialWhatsapp}</p>}
            {profile?.officeHours && <p className="mt-2 text-sm text-white/80">Jam pelayanan: {profile.officeHours}</p>}
          </section>
          <section className="overflow-hidden rounded-3xl border border-[#dce5dc] bg-white shadow-[0_18px_45px_rgba(21,63,45,0.08)]">
            <div className="relative h-72 bg-[#edf2eb] sm:h-[26rem]">
              {profile?.latitude && profile?.longitude ? (
                <iframe
                  title="Peta Kantor Desa Dirgahayu, Kecamatan Kadipaten"
                  src={`https://www.google.com/maps?q=${profile.latitude},${profile.longitude}&z=17&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center text-muted">
                  <MapPin size={25} className="text-secondary" aria-hidden="true" />
                  <p>Peta lokasi belum tersedia.</p>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#183d2c]">Kantor Desa Dirgahayu</h2>
                <p className="mt-1 text-sm leading-6 text-muted">Kecamatan Kadipaten, Kabupaten Tasikmalaya</p>
              </div>
              {profile?.mapUrl && <Link href={profile.mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center rounded-full border border-[#e0bd61] bg-[#e0bd61] px-6 text-sm font-bold !text-[#153f2d] shadow-sm transition-colors hover:border-[#f0d47e] hover:bg-[#f0d47e]">Buka di Google Maps</Link>}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
