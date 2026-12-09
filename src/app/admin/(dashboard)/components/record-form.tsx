"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { ImagePlus, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { adminModules, type AdminModule, type FieldDefinition } from "@/lib/admin/modules";
import { saveRecordAction, type MutationState } from "../actions";

const initialState: MutationState = { error: null, message: null };

const storageFolders: Record<AdminModule, string> = {
  profil: "village_profile",
  pemerintahan: "officials",
  dusun: "dusuns",
  "kelompok-tani": "agriculture",
  "kontak-kelompok-tani": "agriculture",
  "kelompok-komoditas": "agriculture",
  komoditas: "agriculture",
  umkm: "umkm",
  "pemilik-umkm": "umkm",
  "kontak-umkm": "umkm",
  berita: "news",
  "kategori-berita": "news_categories",
  galeri: "galleries",
  pengaturan: "admin",
  admin: "admin",
};

function SubmitButton({ editing }: { editing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-hover disabled:cursor-wait disabled:opacity-70">
      {pending && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
      {pending ? "Menyimpan…" : editing ? "Simpan perubahan" : "Tambah data"}
    </button>
  );
}

function MediaField({ field, module, value }: { field: FieldDefinition; module: AdminModule; value: string }) {
  const [path, setPath] = useState(value);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setMessage("");
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!allowed.includes(file.type) || file.size > 8 * 1024 * 1024) {
      setMessage("Pilih berkas JPG, PNG, WebP, atau AVIF maksimal 8 MB.");
      return;
    }

    setUploading(true);
    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const objectPath = `${storageFolders[module]}/${crypto.randomUUID()}.${extension}`;
    try {
      const { error } = await createClient().storage.from("content-media").upload(objectPath, file, {
        cacheControl: "3600",
        contentType: file.type,
        upsert: false,
      });
      if (error) {
        setMessage("Unggahan gagal. Periksa koneksi dan hak akses Anda.");
        return;
      }
      setPath(objectPath);
      setMessage("Foto berhasil diunggah. Simpan formulir untuk mengaitkannya dengan konten.");
    } catch {
      setMessage("Unggahan gagal. Periksa koneksi dan hak akses Anda.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor={field.name} className="block text-sm font-medium text-ink">{field.label}{field.required && <span className="text-red-700"> *</span>}</label>
      <input id={field.name} name={field.name} value={path} onChange={(event) => setPath(event.target.value)} maxLength={500} required={field.required} placeholder="Path berkas akan muncul setelah diunggah" className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
      <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-ink hover:bg-background">
        {uploading ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <ImagePlus size={16} aria-hidden="true" />}
        {uploading ? "Mengunggah…" : "Pilih foto"}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploading} className="sr-only" onChange={(event) => void handleFile(event.target.files?.[0])} />
      </label>
      {field.hint && <p className="text-xs leading-5 text-muted">{field.hint}</p>}
      {message && <p role="status" className="text-xs leading-5 text-secondary">{message}</p>}
    </div>
  );
}

function Field({ field, module, value, recordId, primaryKey, relatedOptions }: {
  field: FieldDefinition;
  module: AdminModule;
  value: unknown;
  recordId: string | null;
  primaryKey: string;
  relatedOptions: Record<string, { label: string; value: string }[]>;
}) {
  const id = `${module}-${field.name}`;
  const stringValue = (field.name === "value" || field.name === "boundaries") && value !== undefined
      ? JSON.stringify(value, null, 2)
      : Array.isArray(value)
        ? value.join(field.name === "assigned_modules" ? ", " : "\n")
      : typeof value === "string" || typeof value === "number"
      ? String(value)
        : "";

  if (field.type === "image") return <MediaField field={field} module={module} value={stringValue} />;

  if (field.type === "checkbox") {
    return (
      <label className="flex min-h-11 items-center gap-3 text-sm font-medium text-ink">
        <input name={field.name} type="checkbox" defaultChecked={value === undefined ? field.defaultChecked : value === true} className="size-4 accent-primary" />
        {field.label}
      </label>
    );
  }

  if (field.type === "select") {
    return (
      <div className="space-y-2">
        <label htmlFor={id} className="block text-sm font-medium text-ink">{field.label}{field.required && <span className="text-red-700"> *</span>}</label>
        <select id={id} name={field.name} defaultValue={stringValue} required={field.required} className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15">
          {!field.required && <option value="">Tidak dipilih</option>}
          {[...(field.options ?? relatedOptions[field.name] ?? [])].map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
    );
  }

  const common = {
    id,
    name: field.name,
    defaultValue: stringValue,
    required: field.required,
    readOnly: field.name === primaryKey && recordId !== null,
    maxLength: field.type === "textarea" ? 20000 : 500,
    className: "min-h-11 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 read-only:bg-background",
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-ink">{field.label}{field.required && <span className="text-red-700"> *</span>}</label>
      {field.type === "textarea" ? <textarea {...common} rows={5} /> : <input {...common} type={field.type} step={field.type === "number" ? "any" : undefined} />}
      {field.hint && <p className="text-xs leading-5 text-muted">{field.hint}</p>}
    </div>
  );
}

export function RecordForm({ module, recordId, values, relatedOptions = {} }: { module: AdminModule; recordId: string | null; values?: Record<string, unknown>; relatedOptions?: Record<string, { label: string; value: string }[]> }) {
  const definition = adminModules[module];
  const action = saveRecordAction.bind(null, module, recordId);
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} onSubmit={(event) => {
      const nextStatus = new FormData(event.currentTarget).get("status");
      const currentStatus = values?.status;
      if (nextStatus === "published" && currentStatus !== "published" && !window.confirm("Terbitkan konten ini agar dapat dilihat publik?")) event.preventDefault();
      if (nextStatus === "archived" && currentStatus !== "archived" && !window.confirm("Arsipkan konten ini? Konten tidak lagi ditampilkan seperti biasa.")) event.preventDefault();
    }} className="space-y-5 rounded-xl border border-border bg-white p-5 sm:p-7">
      {definition.fields.map((field) => <Field key={field.name} field={field} module={module} value={values?.[field.name]} recordId={recordId} primaryKey={definition.primaryKey} relatedOptions={relatedOptions} />)}
      {state.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{state.error}</p>}
      {state.message && <p role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">{state.message}</p>}
      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <SubmitButton editing={recordId !== null} />
        {recordId && <a href={`/admin/${module}`} className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium text-muted hover:bg-background">Kembali ke daftar</a>}
      </div>
    </form>
  );
}
