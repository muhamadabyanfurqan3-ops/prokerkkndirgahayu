import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = { title: "Kondisi Geografis", description: "Informasi geografis Desa Dirgahayu." };
export default async function GeografisPage() {
  const profile = await getPublishedVillageProfile();
  const boundaries = profile?.boundaries && typeof profile.boundaries === "object" && !Array.isArray(profile.boundaries) ? Object.entries(profile.boundaries) : [];
  const hasData = Boolean(profile?.areaHectares || profile?.altitudeMeters || boundaries.length);
  return <><PageHeader title="Kondisi Geografis" description="Letak, kondisi, luas, dan batas wilayah Desa Dirgahayu." breadcrumbs={[{ label: "Profil Desa", href: "/profil" }, { label: "Geografis" }]} /><div className="container-page py-10 sm:py-14">
    {hasData && profile ? <section className="max-w-3xl rounded-xl border border-border bg-surface p-5 sm:p-7">
      {profile.areaHectares && <p className="text-sm text-muted"><span className="font-semibold text-ink">Luas wilayah: </span>{profile.areaHectares.toString()} hektare</p>}
      <p className="mt-3 text-sm text-muted"><span className="font-semibold text-ink">Ketinggian: </span>{profile.altitudeMeters} mdpl</p><p className="mt-2 text-sm text-muted"><span className="font-semibold text-ink">Suhu rata-rata: </span>{profile.averageTemperatureC} °C</p>
      {profile.officeAddress && <p className="mt-3 text-sm leading-6 text-muted"><span className="font-semibold text-ink">Alamat kantor: </span>{profile.officeAddress}</p>}
      {profile.latitude && profile.longitude && <p className="mt-3 text-sm text-muted">Koordinat: {profile.latitude.toString()}, {profile.longitude.toString()}</p>}
      {boundaries.length > 0 && <div className="mt-5"><h2 className="font-heading font-semibold text-ink">Batas wilayah</h2><dl className="mt-2 grid gap-2 sm:grid-cols-2">{boundaries.map(([direction, description]) => <div key={direction} className="rounded-lg bg-white p-3"><dt className="text-xs font-semibold capitalize text-secondary">{direction}</dt><dd className="mt-1 text-sm text-muted">{typeof description === "string" ? description : JSON.stringify(description)}</dd></div>)}</dl></div>}
      <div className="mt-6"><h2 className="font-heading font-semibold text-ink">Penggunaan lahan</h2><ul className="mt-2 grid gap-2 sm:grid-cols-2">{profile.landUse.map((item) => <li className="rounded-lg bg-sage p-3 text-sm text-muted" key={item.name}>{item.name}: <strong className="text-ink">{item.hectares.toLocaleString("id-ID")} ha</strong></li>)}</ul></div>
      <div className="mt-6"><h2 className="font-heading font-semibold text-ink">Jarak dari kantor desa</h2><ul className="mt-2 grid gap-2 sm:grid-cols-2">{profile.distancesKm.map((item) => <li className="rounded-lg bg-sage p-3 text-sm text-muted" key={item.label}>{item.label}: <strong className="text-ink">{item.value.toLocaleString("id-ID")} km</strong></li>)}</ul></div>
    </section> : <EmptyState title="Informasi geografis belum tersedia" description="Kondisi dan batas wilayah akan ditampilkan setelah data resmi desa diverifikasi." />}
  </div></>;
}
