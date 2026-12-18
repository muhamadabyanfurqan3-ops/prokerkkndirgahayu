import "dotenv/config";
import { hash } from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL belum dikonfigurasi.");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) });
  try {
  const dusuns = [
    ["palumbungan", "Palumbungan", "Pak Hendi"],
    ["gebrong", "Gebrong", "Bu Nining"],
    ["cilongkeang", "Cilongkeang", "Yaya Rohana"],
    ["trowek", "Trowek", "Deni"],
    ["cipeusing", "Cipeusing", "Bu Risma"],
    ["cijontang", "Cijontang", "Mak Edah"],
  ];
  const dusunRecords = [];
  for (const [slug, name, headName] of dusuns) {
    const record = await prisma.dusun.upsert({
      where: { slug },
      create: { slug, name, headName, status: "published", publishedAt: new Date() },
      update: { name, headName, status: "published", publishedAt: new Date() },
    });
    dusunRecords.push(record);
  }
  await prisma.official.upsert({
    where: { slug: "asep-budi-wahyudin" },
    create: { slug: "asep-budi-wahyudin", fullName: "Asep Budi Wahyudin", positionTitle: "Kepala Desa", status: "published", publishedAt: new Date() },
    update: { fullName: "Asep Budi Wahyudin", positionTitle: "Kepala Desa", status: "published", publishedAt: new Date() },
  });
  await prisma.official.upsert({
    where: { slug: "dewi-sekretaris-desa" },
    create: { slug: "dewi-sekretaris-desa", fullName: "Ibu Dewi", positionTitle: "Sekretaris Desa", status: "published", publishedAt: new Date() },
    update: { fullName: "Ibu Dewi", positionTitle: "Sekretaris Desa", status: "published", publishedAt: new Date() },
  });
  for (const [slug, fullName, dusunSlug] of [
    ["punduh-palumbungan", "Pak Hendi", "palumbungan"],
    ["punduh-gebrong", "Bu Nining", "gebrong"],
    ["punduh-cilongkeang", "Yaya Rohana", "cilongkeang"],
    ["punduh-trowek", "Deni", "trowek"],
    ["punduh-cipeusing", "Bu Risma", "cipeusing"],
    ["punduh-cijontang", "Mak Edah", "cijontang"],
  ]) {
    const dusun = dusunRecords.find((record) => record.slug === dusunSlug);
    if (!dusun) throw new Error(`Dusun ${dusunSlug} tidak ditemukan.`);
    await prisma.official.upsert({
      where: { slug },
      create: { slug, fullName, positionTitle: "Punduh", dusunId: dusun.id, status: "published", publishedAt: new Date() },
      update: { fullName, positionTitle: "Punduh", dusunId: dusun.id, status: "published", publishedAt: new Date() },
    });
  }
  for (const [slug, fullName, dusunSlug] of [
    ["ketua-kt-palumbungan", "Pak Misbah", "palumbungan"],
    ["ketua-kt-trowek", "Pak Ujang", "trowek"],
    ["ketua-kt-cilongkeang", "Pak Itang", "cilongkeang"],
    ["ketua-kt-cijontang", "Ibu Edah", "cijontang"],
    ["ketua-kt-gebrong", "Pak Enjang", "gebrong"],
    ["ketua-kt-cipeusing", "Pak Ana", "cipeusing"],
  ]) {
    const dusun = dusunRecords.find((record) => record.slug === dusunSlug);
    if (!dusun) throw new Error(`Dusun ${dusunSlug} tidak ditemukan.`);
    await prisma.official.upsert({
      where: { slug },
      create: { slug, fullName, positionTitle: "Ketua Kelompok Tani", dusunId: dusun.id, status: "published", publishedAt: new Date() },
      update: { fullName, positionTitle: "Ketua Kelompok Tani", dusunId: dusun.id, status: "published", publishedAt: new Date() },
    });
  }
  for (const [slug, name] of [
    ["berita-desa", "Berita Desa"], ["pengumuman", "Pengumuman"],
    ["kegiatan-pemerintahan", "Kegiatan Pemerintahan"], ["kegiatan-masyarakat", "Kegiatan Masyarakat"],
    ["informasi-pertanian", "Informasi Pertanian"], ["informasi-umkm", "Informasi UMKM"],
  ]) {
    await prisma.newsCategory.upsert({ where: { slug }, create: { slug, name }, update: { name, isActive: true } });
  }

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password && password.length >= 12) {
    const existing = await prisma.adminUser.findUnique({ where: { email } });
    if (existing) {
      console.info(`Akun admin ${email} sudah ada; tidak ada perubahan.`);
    } else {
      await prisma.adminUser.create({
        data: { email, passwordHash: await hash(password, 12), fullName: "Administrator Desa", role: "super_admin", isActive: true },
      });
      console.info(`Akun super admin ${email} berhasil dibuat.`);
    }
  } else {
    console.info("Data profil desa awal disiapkan. Isi ADMIN_EMAIL dan ADMIN_PASSWORD (minimal 12 karakter) untuk membuat akun admin awal.");
  }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
