"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { hash } from "bcryptjs";
import { canManageModule, requireAdmin } from "@/lib/admin/authorization";
import { adminModules, isAdminModule, type AdminModule } from "@/lib/admin/modules";
import { getDelegate, toCamelCase } from "@/lib/admin/database";

export type MutationState = { error: string | null; message: string | null };
const uuidSchema = z.string().uuid();
const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.");

function validatePayload(module: AdminModule, formData: FormData) {
  const definition = adminModules[module];
  const raw: Record<string, unknown> = {};

  for (const field of definition.fields) {
    const input = formData.get(field.name);
    if (field.type === "checkbox") {
      raw[field.name] = input === "on";
      continue;
    }
    if (typeof input !== "string") return { error: `Kolom ${field.label} tidak valid.` } as const;
    const value = input.trim();
    if (field.required && !value) return { error: `${field.label} wajib diisi.` } as const;
    if (field.type === "number") {
      if (!value) raw[field.name] = null;
      else {
        const number = z.coerce.number().finite().safeParse(value);
        if (!number.success) return { error: `${field.label} harus berupa angka yang valid.` } as const;
        raw[field.name] = number.data;
      }
      continue;
    }
    if (field.type === "date") {
      if (!value) raw[field.name] = null;
      else {
        const date = z.iso.date().safeParse(value);
        if (!date.success) return { error: `Tanggal ${field.label.toLowerCase()} tidak valid.` } as const;
        raw[field.name] = value;
      }
      continue;
    }
    if (field.type === "select" && field.options && value && !field.options.some((option) => option.value === value)) {
      return { error: `Pilihan ${field.label.toLowerCase()} tidak valid.` } as const;
    }
    if (field.name === "slug" && value) {
      const slug = slugSchema.safeParse(value);
      if (!slug.success) return { error: slug.error.issues[0]?.message ?? "Slug tidak valid." } as const;
    }
    if (["dusun_id", "category_id", "farmer_group_id", "commodity_id", "umkm_id"].includes(field.name) && value) {
      const id = uuidSchema.safeParse(value);
      if (!id.success) return { error: `${field.label} harus berupa UUID yang valid.` } as const;
    }
    if ((field.type === "image" || field.type === "file") && value && (value.startsWith("/") || value.includes("..") || value.length > 500)) {
      return { error: `Path pada kolom ${field.label.toLowerCase()} tidak valid.` } as const;
    }
    const maxLength = field.type === "textarea" ? 20000 : field.type === "password" ? 128 : 500;
    const parsedText = z.string().max(maxLength).safeParse(value);
    if (!parsedText.success) return { error: `${field.label} terlalu panjang.` } as const;
    raw[field.name] = value || null;
  }

  const payload = z.record(z.string(), z.unknown()).safeParse(raw);
  if (!payload.success) return { error: "Data formulir tidak valid." } as const;

  if (module === "admin") {
    const profile = raw as Record<string, unknown>;
    const email = z.string().trim().email().max(254).safeParse(profile.email);
    if (!email.success) return { error: "Alamat email admin tidak valid." } as const;
    profile.email = email.data.toLowerCase();
    if (typeof profile.password === "string" && profile.password && profile.password.length < 12) {
      return { error: "Kata sandi admin harus memiliki minimal 12 karakter." } as const;
    }
    const role = profile.role;
    const assigned = typeof profile.assigned_modules === "string"
      ? profile.assigned_modules.split(",").map((item) => item.trim()).filter(Boolean)
      : [];
    const allowed = new Set(["news", "news_categories", "galleries"]);
    if (assigned.some((item) => !allowed.has(item))) {
      return { error: "Modul editor hanya dapat berisi news, news_categories, dan galleries." } as const;
    }
    raw.assigned_modules = role === "editor" ? [...new Set(assigned)] : [];
  }
  if (module === "profil") {
    raw.mission = typeof raw.mission === "string" ? raw.mission.split("\n").map((item) => item.trim()).filter(Boolean) : [];
    try {
      raw.boundaries = raw.boundaries ? JSON.parse(String(raw.boundaries)) : {};
    } catch {
      return { error: "Batas administratif harus berisi JSON yang valid." } as const;
    }
  }
  if (module === "layanan") {
    raw.requirements = typeof raw.requirements === "string" ? raw.requirements.split("\n").map((item) => item.trim()).filter(Boolean) : [];
  }
  if (module === "profil" && typeof raw.map_url === "string" && raw.map_url) {
    const mapUrl = z.string().url().refine((value) => value.startsWith("https://"), "Tautan peta harus menggunakan HTTPS.").safeParse(raw.map_url);
    if (!mapUrl.success) return { error: "Tautan peta harus berupa URL HTTPS yang valid." } as const;
  }

  return { data: raw } as const;
}

async function getAuthorizedEditor(module: AdminModule) {
  const session = await requireAdmin();
  if (!canManageModule(session.profile, module)) return null;
  return session;
}

export async function saveRecordAction(
  module: AdminModule,
  recordId: string | null,
  _previousState: MutationState,
  formData: FormData,
): Promise<MutationState> {
  if (!isAdminModule(module)) return { error: "Modul tidak valid.", message: null };
  if (module === "kelompok-komoditas" && recordId) return { error: "Relasi komoditas tidak dapat diubah. Hapus relasi lama lalu tambahkan relasi yang benar.", message: null };
  if (recordId && (module === "pengaturan" ? !/^[a-z][a-z0-9_]*$/.test(recordId) : !uuidSchema.safeParse(recordId).success)) {
    return { error: "ID data tidak valid.", message: null };
  }
  const session = await getAuthorizedEditor(module);
  if (!session) return { error: "Anda tidak memiliki izin untuk mengelola modul ini.", message: null };

  const parsed = validatePayload(module, formData);
  if ("error" in parsed) return { error: parsed.error ?? "Data formulir tidak valid.", message: null };
  const { data } = parsed;
  const definition = adminModules[module];
  if (module === "pengaturan") {
    const key = z.string().regex(/^[a-z][a-z0-9_]*$/).safeParse(data.key);
    let settingValue: unknown;
    try {
      settingValue = JSON.parse(String(data.value));
    } catch {
      return { error: "Nilai pengaturan harus berisi JSON yang valid.", message: null };
    }
    if (!key.success) return { error: "Kunci pengaturan hanya boleh memakai huruf kecil, angka, dan garis bawah." , message: null };
    data.value = settingValue;
    if (recordId && recordId !== key.data) return { error: "Kunci pengaturan tidak dapat diubah setelah dibuat.", message: null };
  }
  if (module === "admin" && recordId === session.userId && (data.role !== "super_admin" || data.is_active !== true)) {
    return { error: "Peran dan status akun Super Admin yang sedang digunakan tidak dapat diturunkan atau dinonaktifkan sendiri.", message: null };
  }
  if (module === "admin" && !recordId && (typeof data.password !== "string" || data.password.length < 12)) {
    return { error: "Kata sandi admin baru harus memiliki minimal 12 karakter.", message: null };
  }

  if (definition.content) {
    data.updated_by = session.userId;
    let previousPublishedAt: Date | null = null;
    if (recordId) {
      try {
        const existing = await getDelegate(module).findUnique({ where: { [toCamelCase(definition.primaryKey)]: recordId } }) as Record<string, unknown> | null;
        if (existing?.publishedAt instanceof Date) previousPublishedAt = existing.publishedAt;
      } catch {
        return { error: "Data yang akan diperbarui tidak dapat dimuat dari database.", message: null };
      }
    }
    data.published_at = data.status === "published"
      ? previousPublishedAt ?? new Date().toISOString()
      : data.status === "archived" ? previousPublishedAt : null;
    if (!recordId) data.created_by = session.userId;
  }
  if (module === "berita" && !recordId) data.author_id = session.userId;
  if (["kontak-kelompok-tani", "pemilik-umkm", "kontak-umkm"].includes(module)) {
    const approved = data.publication_approved === true;
    data.approved_by = approved ? session.userId : null;
    data.approved_at = approved ? new Date().toISOString() : null;
  }

  try {
    const delegate = getDelegate(module);
    const prismaData: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      if (module === "admin" && key === "password") continue;
      const camelKey = toCamelCase(key);
      if (value !== undefined) prismaData[camelKey] = ["termStart", "termEnd", "publishedAt", "approvedAt"].includes(camelKey) && typeof value === "string" ? new Date(value) : value;
    }
    if (module === "admin" && typeof data.password === "string" && data.password) prismaData.passwordHash = await hash(data.password, 12);
    if (module === "admin" && recordId && !prismaData.passwordHash) delete prismaData.passwordHash;
    if (module === "pengaturan") {
      await delegate.upsert({ where: { key: data.key }, create: prismaData, update: prismaData });
    } else if (module === "profil") {
      await delegate.upsert({ where: { profileKey: "main" }, create: prismaData, update: prismaData });
    } else if (module === "pemilik-umkm") {
      await delegate.upsert({ where: { umkmId: data.umkm_id }, create: prismaData, update: prismaData });
    } else if (recordId) {
      await delegate.update({ where: { [toCamelCase(definition.primaryKey)]: recordId }, data: prismaData });
    } else {
      await delegate.create({ data: prismaData });
    }
  } catch (error) {
    const errorCode = typeof error === "object" && error !== null && "code" in error ? error.code : null;
    return { error: errorCode === "P2002" ? "Slug, email, atau nilai unik sudah digunakan." : "Data gagal disimpan. Periksa kembali isian dan relasinya.", message: null };
  }

  revalidatePath(`/admin/${module}`);
  revalidatePath("/admin");
  return { error: null, message: recordId ? "Perubahan berhasil disimpan." : "Data baru berhasil ditambahkan." };
}

export async function deleteRecordAction(module: AdminModule, recordId: string): Promise<MutationState> {
  if (!isAdminModule(module)) return { error: "Modul tidak valid.", message: null };
  const session = await getAuthorizedEditor(module);
  if (!session) return { error: "Anda tidak memiliki izin untuk mengelola modul ini.", message: null };
  const definition = adminModules[module];
  if (module === "kelompok-komoditas") {
    const [groupId, commodityId, ...extra] = recordId.split("|");
    if (extra.length || !uuidSchema.safeParse(groupId).success || !uuidSchema.safeParse(commodityId).success) {
      return { error: "ID relasi tidak valid.", message: null };
    }
    try { await getDelegate(module).delete({ where: { farmerGroupId_commodityId: { farmerGroupId: groupId, commodityId } } }); }
    catch { return { error: "Relasi gagal dihapus.", message: null }; }
    revalidatePath(`/admin/${module}`);
    revalidatePath("/admin");
    return { error: null, message: "Relasi berhasil dihapus." };
  }
  if (module === "pengaturan" ? !/^[a-z][a-z0-9_]*$/.test(recordId) : !uuidSchema.safeParse(recordId).success) {
    return { error: "ID data tidak valid.", message: null };
  }
  if (module === "admin" && recordId === session.userId) {
    return { error: "Akun yang sedang digunakan tidak dapat menghapus aksesnya sendiri.", message: null };
  }

  try { await getDelegate(module).delete({ where: { [toCamelCase(definition.primaryKey)]: recordId } }); }
  catch { return { error: "Data gagal dihapus. Pastikan data tidak masih digunakan oleh konten lain.", message: null }; }

  revalidatePath(`/admin/${module}`);
  revalidatePath("/admin");
  return { error: null, message: "Data berhasil dihapus." };
}

