import { NextResponse } from "next/server";
import { canManageModule, getAdminSession } from "@/lib/admin/authorization";
import { isAdminModule } from "@/lib/admin/modules";
import { createStorageKey, putFile } from "@/lib/storage";

const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};
const documentTypes: Record<string, string> = { "application/pdf": "pdf" };

function hasExpectedSignature(type: string, bytes: Buffer) {
  if (type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/png") return bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (type === "image/webp") return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  if (type === "image/avif") return bytes.toString("ascii", 4, 8) === "ftyp" && /^(avif|avis)$/.test(bytes.toString("ascii", 8, 12));
  if (type === "application/pdf") return bytes.toString("ascii", 0, 5) === "%PDF-";
  return false;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Sesi admin tidak berlaku." }, { status: 401 });

  const formData = await request.formData();
  const moduleSlug = formData.get("module");
  const file = formData.get("file");
  if (typeof moduleSlug !== "string" || !isAdminModule(moduleSlug) || !canManageModule(session.profile, moduleSlug)) {
    return NextResponse.json({ error: "Anda tidak memiliki izin mengunggah berkas." }, { status: 403 });
  }
  const isAnnouncementDocument = moduleSlug === "pengumuman" && file instanceof File && Boolean(documentTypes[file.type]);
  const acceptedImage = file instanceof File ? imageTypes[file.type] : undefined;
  const maxSize = isAnnouncementDocument ? 10 * 1024 * 1024 : 8 * 1024 * 1024;
  if (!(file instanceof File) || (!acceptedImage && !isAnnouncementDocument) || file.size === 0 || file.size > maxSize) {
    return NextResponse.json({ error: "Pilih gambar JPG, PNG, WebP, atau AVIF maksimal 8 MB; pengumuman dapat memakai PDF maksimal 10 MB." }, { status: 400 });
  }

  try {
    const body = Buffer.from(await file.arrayBuffer());
    if (!hasExpectedSignature(file.type, body)) {
      return NextResponse.json({ error: "Isi berkas tidak sesuai dengan format yang diizinkan." }, { status: 400 });
    }
    const key = createStorageKey(moduleSlug, isAnnouncementDocument ? documentTypes[file.type] : acceptedImage!);
    await putFile({ key, contentType: file.type, body });
    return NextResponse.json({ key });
  } catch {
    return NextResponse.json({ error: "Unggahan gagal. Periksa konfigurasi penyimpanan." }, { status: 500 });
  }
}
