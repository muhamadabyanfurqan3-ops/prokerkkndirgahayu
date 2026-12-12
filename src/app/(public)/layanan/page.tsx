import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/public/page-elements";
import { getPublishedServices } from "@/services/public-content";

export const metadata: Metadata = { title: "Layanan Publik", description: "Informasi layanan publik Desa Dirgahayu." };

export default async function LayananPage() {
  const services = await getPublishedServices();
  return <>
    <PageHeader title="Layanan Publik" description="Informasi layanan yang diterbitkan Pemerintah Desa Dirgahayu." breadcrumbs={[{ label: "Layanan Publik" }]} />
    <div className="container-page py-10 sm:py-14">
      {services.length ? <ul className="grid gap-4 md:grid-cols-2">{services.map((service) => <li key={service.id} className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="font-heading text-xl font-semibold text-ink">{service.title}</h2>
        {service.description && <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>}
        {service.requirements.length > 0 && <div className="mt-4"><h3 className="text-sm font-semibold text-ink">Persyaratan</h3><ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-muted">{service.requirements.map((item) => <li key={item}>{item}</li>)}</ul></div>}
        {service.procedure && <p className="mt-4 text-sm leading-6 text-muted"><span className="font-semibold text-ink">Prosedur: </span>{service.procedure}</p>}
        {service.schedule && <p className="mt-2 text-sm text-muted"><span className="font-semibold text-ink">Jadwal: </span>{service.schedule}</p>}
      </li>)}</ul> : <EmptyState title="Belum ada informasi layanan" description="Informasi layanan akan ditampilkan setelah dikonfirmasi dan disetujui untuk publikasi." />}
    </div>
  </>;
}
