import { EmptyState } from "@/components/public/page-elements";
import Link from "next/link";
import { PageHeader } from "@/components/public/page-elements";
import { getPublishedBusiness } from "@/services/public-content";
import { getPublishedBusinesses } from "@/services/public-content";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const businesses = await getPublishedBusinesses();
  return businesses.length ? businesses.map(({ slug }) => ({ slug })) : [{ slug: "detail-belum-tersedia" }];
}

export default async function UmkmDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const business = await getPublishedBusiness(slug);
  if (!business) return <><PageHeader title="Detail UMKM" description="Informasi usaha lokal Desa Dirgahayu." breadcrumbs={[{ label: "UMKM", href: "/umkm" }, { label: "Detail" }]} /><div className="container-page py-10 sm:py-14"><EmptyState title="Detail UMKM belum tersedia" description="Halaman ini siap menampilkan profil usaha setelah data UMKM terverifikasi ditambahkan ke konten website." /><Link href="/umkm" className="mt-6 inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold text-primary hover:bg-sage">Kembali ke direktori UMKM</Link></div></>;
  return <>
    <PageHeader title={business.businessName} description={business.category ?? "Usaha lokal Desa Dirgahayu."} breadcrumbs={[{ label: "UMKM", href: "/umkm" }, { label: business.businessName }]} />
    <article className="container-page py-10 sm:py-14">
      <div className="max-w-3xl rounded-xl border border-border bg-surface p-5 sm:p-7">
        {business.description && <p className="text-base leading-7 text-ink">{business.description}</p>}
        {business.address && <p className="mt-4 text-sm leading-6 text-muted">{business.address}{business.dusun ? ` · Dusun ${business.dusun.name}` : ""}</p>}
        {business.owner?.publicationApproved && <p className="mt-4 text-sm text-muted">Pemilik: {business.owner.ownerName}</p>}
        {business.contacts.length > 0 && <div className="mt-5 border-t border-border pt-4"><h2 className="font-heading font-semibold text-ink">Kontak usaha</h2>
          <ul className="mt-2 space-y-1 text-sm">{business.contacts.map((contact) => <li key={contact.contactType}><span className="text-muted">{contact.contactType === "whatsapp" ? "WhatsApp" : "Telepon"}:</span> {contact.contactValue}</li>)}</ul>
        </div>}
        <Link href="/umkm" className="mt-6 inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold text-primary hover:bg-white">Kembali ke direktori UMKM</Link>
      </div>
    </article>
  </>;
}
