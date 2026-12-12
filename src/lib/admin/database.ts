import "server-only";

import type { AdminModule } from "@/lib/admin/modules";
import { prisma } from "@/lib/prisma";

const delegateNames: Record<AdminModule, string> = {
  profil: "villageProfile",
  pemerintahan: "official",
  dusun: "dusun",
  "kelompok-tani": "farmerGroup",
  "kontak-kelompok-tani": "farmerGroupContact",
  "kelompok-komoditas": "farmerGroupCommodity",
  komoditas: "commodity",
  umkm: "umkm",
  "pemilik-umkm": "umkmPublicOwner",
  "kontak-umkm": "umkmContact",
  berita: "news",
  pengumuman: "announcement",
  potensi: "villagePotential",
  layanan: "publicService",
  "kategori-berita": "newsCategory",
  galeri: "gallery",
  pengaturan: "siteSetting",
  admin: "adminUser",
};

export interface PrismaDelegate {
  findMany(args?: Record<string, unknown>): Promise<unknown[]>;
  findUnique(args: Record<string, unknown>): Promise<unknown>;
  count(args?: Record<string, unknown>): Promise<number>;
  create(args: Record<string, unknown>): Promise<unknown>;
  update(args: Record<string, unknown>): Promise<unknown>;
  delete(args: Record<string, unknown>): Promise<unknown>;
  upsert(args: Record<string, unknown>): Promise<unknown>;
}

export function getDelegate(module: AdminModule): PrismaDelegate {
  return (prisma as unknown as Record<string, PrismaDelegate>)[delegateNames[module]];
}

export function toCamelCase(value: string) {
  return value.replace(/_([a-z])/g, (_, character: string) => character.toUpperCase());
}

export function toSnakeCase(value: string) {
  return value.replace(/[A-Z]/g, (character) => `_${character.toLowerCase()}`);
}

export function serializeRecord(record: unknown): Record<string, unknown> {
  if (!record || typeof record !== "object") return {};
  return Object.fromEntries(Object.entries(record).filter(([key]) => key !== "passwordHash").map(([key, value]) => [
    toSnakeCase(key),
    value instanceof Date ? value.toISOString() : value && typeof value === "object" && "toNumber" in value && typeof value.toNumber === "function" ? value.toNumber() : value,
  ]));
}

export function serializeRecords(records: unknown[]) {
  return records.map(serializeRecord);
}
