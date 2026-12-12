import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

export type StoredFile = { key: string; contentType: string; body: Buffer };

const r2Configured = Boolean(
  process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY && process.env.R2_BUCKET_NAME,
);

const r2 = r2Configured
  ? new S3Client({
      region: "auto",
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID!, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY! },
    })
  : null;

function safeKey(key: string) {
  const normalized = key.replaceAll("\\", "/");
  if (!normalized || normalized.startsWith("/") || normalized.split("/").some((part) => !part || part === "." || part === "..")) {
    throw new Error("Kunci berkas tidak valid.");
  }
  return normalized;
}

export function createStorageKey(folder: string, extension: string) {
  const safeFolder = safeKey(folder);
  const safeExtension = extension.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) || "bin";
  return `${safeFolder}/${randomUUID()}.${safeExtension}`;
}

export async function putFile(file: StoredFile) {
  const key = safeKey(file.key);
  if (process.env.NODE_ENV === "production" && !r2) throw new Error("Konfigurasi Cloudflare R2 belum lengkap.");
  if (r2) {
    await r2.send(new PutObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key: key, Body: file.body, ContentType: file.contentType }));
    return { key, url: process.env.R2_PUBLIC_URL ? `${process.env.R2_PUBLIC_URL.replace(/\/$/, "")}/${key}` : key };
  }

  const root = path.resolve(process.cwd(), "public", "uploads");
  const destination = path.resolve(root, ...key.split("/"));
  if (!destination.startsWith(`${root}${path.sep}`)) throw new Error("Lokasi berkas tidak valid.");
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, file.body, { flag: "wx" });
  return { key, url: `/uploads/${key}` };
}

export async function deleteFile(key: string) {
  const safe = safeKey(key);
  if (process.env.NODE_ENV === "production" && !r2) throw new Error("Konfigurasi Cloudflare R2 belum lengkap.");
  if (r2) {
    await r2.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key: safe }));
    return;
  }

  const root = path.resolve(process.cwd(), "public", "uploads");
  const destination = path.resolve(root, ...safe.split("/"));
  if (!destination.startsWith(`${root}${path.sep}`)) throw new Error("Lokasi berkas tidak valid.");
  try { await unlink(destination); } catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
}
