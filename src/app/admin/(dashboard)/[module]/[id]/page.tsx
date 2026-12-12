import Link from "next/link";
import { notFound } from "next/navigation";
import { RecordForm } from "../../components/record-form";
import { canAccessAdminModule } from "@/lib/admin/authorization";
import { adminModules, isAdminModule } from "@/lib/admin/modules";
import { getRelatedOptions } from "@/lib/admin/relations";
import { getDelegate, serializeRecord, toCamelCase } from "@/lib/admin/database";

export default async function EditRecordPage({ params }: { params: Promise<{ module: string; id: string }> }) {
  const { module: rawModule, id } = await params;
  if (!isAdminModule(rawModule)) notFound();
  if (!(await canAccessAdminModule(rawModule))) notFound();
  const definition = adminModules[rawModule];
  const delegate = getDelegate(rawModule);
  const primaryKey = rawModule === "admin" ? "id" : definition.primaryKey;
  const [record, relatedOptions] = await Promise.all([
    delegate.findUnique({ where: { [toCamelCase(primaryKey)]: id } }),
    getRelatedOptions(rawModule),
  ]);
  if (!record) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link href={`/admin/${rawModule}`} className="text-sm font-medium text-primary hover:underline">← Kembali ke {definition.title}</Link>
        <h1 className="font-heading mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink">Ubah {definition.title.toLowerCase()}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">Perubahan langsung disimpan ke database setelah formulir dikirim.</p>
      </div>
      <RecordForm module={rawModule} recordId={id} values={serializeRecord(record)} relatedOptions={relatedOptions} />
    </div>
  );
}
