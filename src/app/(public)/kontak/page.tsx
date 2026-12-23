import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description: "Informasi lokasi dan kontak resmi Desa Dirgahayu.",
};

const officeSchedule = [
  { day: "Senin", start: "08:00", end: "16:00" },
  { day: "Selasa", start: "08:00", end: "16:00" },
  { day: "Rabu", start: "08:00", end: "16:00" },
  { day: "Kamis", start: "08:00", end: "16:00" },
  { day: "Jumat", start: "08:00", end: "16:00" },
  { day: "Sabtu", start: null, end: null },
  { day: "Minggu", start: null, end: null },
];

export default async function KontakPage() {
  const profile = await getPublishedVillageProfile();

  return (
    <>
      <PageHeader
        title="Kontak & Lokasi"
        description="Informasi lokasi dan kanal resmi Pemerintah Desa Dirgahayu."
        breadcrumbs={[{ label: "Kontak" }]}
      />
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col gap-6">
            <section className="rounded-3xl bg-[#153f2d] p-7 text-white shadow-[0_18px_45px_rgba(21,63,45,0.12)] sm:p-9">
              <span className="flex size-12 items-center justify-center rounded-full bg-white/10 text-[#d8e6d1]">
                <MapPin size={21} aria-hidden="true" />
              </span>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d8e6d1]">
                Kunjungi kami
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold tracking-[-0.03em] text-white">
                Lokasi kantor desa
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                {profile?.officeAddress ??
                  "Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat, Indonesia."}
              </p>
              {profile?.officePhone && (
                <a
                  href={`tel:${profile.officePhone.replace(/[^+\d]/g, "")}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#e6c773]"
                >
                  <Phone size={15} aria-hidden="true" />
                  Sekretaris Desa (Ibu Dewi): {profile.officePhone}
                </a>
              )}
              {profile?.officialWhatsapp && (
                <p className="mt-2 text-sm text-white/80">
                  WhatsApp resmi: {profile.officialWhatsapp}
                </p>
              )}
            </section>

            <section className="overflow-hidden rounded-3xl border border-[#dce5dc] bg-white shadow-[0_18px_45px_rgba(21,63,45,0.08)]">
              <div className="flex items-center gap-3 border-b border-[#e7eee6] px-6 py-4">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#edf2eb] text-[#153f2d]">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[#183d2c]">
                    Jam Kerja
                  </h2>
                  {profile?.officeHours && (
                    <p className="text-xs text-muted">{profile.officeHours}</p>
                  )}
                </div>
              </div>

              <div className="p-5">
                <div className="overflow-hidden rounded-xl border border-[#dce5dc]">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#153f2d] text-white">
                        <th className="px-4 py-3 text-center font-semibold">Hari</th>
                        <th className="px-4 py-3 text-center font-semibold">Mulai</th>
                        <th className="px-4 py-3 text-center font-semibold">Selesai</th>
                      </tr>
                    </thead>
                    <tbody>
                      {officeSchedule.map((row, index) => (
                        <tr
                          key={row.day}
                          className={`border-t border-[#e7eee6] ${
                            index % 2 === 1 ? "bg-[#f6f9f5]" : "bg-white"
                          }`}
                        >
                          <td className="px-4 py-2.5 text-center font-medium text-[#183d2c]">
                            {row.day}
                          </td>
                          {row.start && row.end ? (
                            <>
                              <td className="px-4 py-2.5 text-center tabular-nums text-ink/80">
                                {row.start}
                              </td>
                              <td className="px-4 py-2.5 text-center tabular-nums text-ink/80">
                                {row.end}
                              </td>
                            </>
                          ) : (
                            <td colSpan={2} className="px-4 py-2 text-center">
                              <span className="inline-flex items-center justify-center rounded-md bg-red-500 px-3.5 py-1 text-xs font-semibold text-white">
                                Libur
                              </span>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>

          <section className="flex flex-col overflow-hidden rounded-3xl border border-[#dce5dc] bg-white shadow-[0_18px_45px_rgba(21,63,45,0.08)]">
            <div className="relative min-h-[20rem] flex-1 bg-[#edf2eb] sm:min-h-[26rem]">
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
                <h2 className="font-heading text-lg font-semibold text-[#183d2c]">
                  Kantor Desa Dirgahayu
                </h2>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Kecamatan Kadipaten, Kabupaten Tasikmalaya
                </p>
              </div>
              {profile?.mapUrl && (
                <Link
                  href={profile.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center rounded-full border border-[#e0bd61] bg-[#e0bd61] px-6 text-sm font-bold !text-[#153f2d] shadow-sm transition-colors hover:border-[#f0d47e] hover:bg-[#f0d47e]"
                >
                  Buka di Google Maps
                </Link>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
