import Link from "next/link";
import { notFound } from "next/navigation";
import { RecordForm } from "../../components/record-form";
import { canAccessAdminModule } from "@/lib/admin/authorization";
import { adminModules, isAdminModule } from "@/lib/admin/modules";
import { getRelatedOptions } from "@/lib/admin/relations";

export default async function NewRecordPage({ params }: { params: Promise<{ module: string }> }) {
  const { module: rawModule } = await params;
  if (!isAdminModule(rawModule)) notFound();
  if (!(await canAccessAdminModule(rawModule))) notFound();
  const definition = adminModules[rawModule];
  const relatedOptions = await getRelatedOptions(rawModule);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link href={`/admin/${rawModule}`} className="text-sm font-medium text-primary hover:underline">← Kembali ke {definition.title}</Link>
        <h1 className="font-heading mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink">Tambah {definition.title.toLowerCase()}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">Isi informasi yang telah diverifikasi. Konten baru tersimpan sebagai draft kecuali status publikasi dipilih.</p>
      </div>
      <RecordForm module={rawModule} recordId={null} relatedOptions={relatedOptions} />
    </div>
  );
}
