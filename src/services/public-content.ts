import "server-only";

import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function getPublishedDusuns() {
  await connection();
  const dusuns = await prisma.dusun.findMany({
    where: { status: "published" },
    orderBy: { name: "asc" },
    include: { officials: { where: { status: "published", positionTitle: "Punduh" }, select: { fullName: true }, take: 1 } },
  });
  return dusuns.map((dusun) => ({
    slug: dusun.slug,
    name: `Dusun ${dusun.name}`,
    punduh: dusun.officials[0]?.fullName ?? dusun.headName ?? "",
  }));
}

export async function getPublishedVillageLeader() {
  await connection();
  return prisma.official.findFirst({
    where: { positionTitle: "Kepala Desa", status: "published" },
    orderBy: { publishedAt: "desc" },
    select: { fullName: true, positionTitle: true },
  });
}

export async function getPublishedVillageProfile() {
  await connection();
  return prisma.villageProfile.findFirst({ where: { status: "published" }, orderBy: { publishedAt: "desc" } });
}

export async function getPublishedNews(limit?: number) {
  await connection();
  return prisma.news.findMany({
    where: { status: "published", publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
    take: limit,
    select: { slug: true, title: true, excerpt: true, publishedAt: true },
  });
}

export async function getPublishedNewsArticle(slug: string) {
  await connection();
  return prisma.news.findFirst({ where: { slug, status: "published", publishedAt: { lte: new Date() } } });
}

export async function getPublishedAnnouncements(limit?: number) {
  await connection();
  return prisma.announcement.findMany({
    where: { status: "published", publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" }, take: limit,
    select: { slug: true, title: true, summary: true, publishedAt: true },
  });
}

export async function getPublishedAnnouncement(slug: string) {
  await connection();
  return prisma.announcement.findFirst({ where: { slug, status: "published", publishedAt: { lte: new Date() } } });
}

export async function getPublishedPotentials() {
  await connection();
  return prisma.villagePotential.findMany({ where: { status: "published", publishedAt: { lte: new Date() } }, orderBy: { title: "asc" } });
}

export async function getPublishedServices() {
  await connection();
  return prisma.publicService.findMany({ where: { status: "published", publishedAt: { lte: new Date() } }, orderBy: { title: "asc" } });
}

export async function getPublishedGalleries() {
  await connection();
  return prisma.gallery.findMany({ where: { status: "published", publishedAt: { lte: new Date() } }, orderBy: { publishedAt: "desc" } });
}

export async function getPublishedBusinesses() {
  await connection();
  return prisma.umkm.findMany({
    where: { status: "published", publishedAt: { lte: new Date() } }, orderBy: { businessName: "asc" },
    include: {
      dusun: { select: { name: true } },
      owner: { select: { ownerName: true, publicationApproved: true } },
      contacts: { where: { publicationApproved: true }, select: { contactType: true, contactValue: true } },
    },
  });
}

export async function getPublishedBusiness(slug: string) {
  await connection();
  return prisma.umkm.findFirst({
    where: { slug, status: "published", publishedAt: { lte: new Date() } },
    include: {
      dusun: { select: { name: true } },
      owner: { select: { ownerName: true, publicationApproved: true } },
      contacts: { where: { publicationApproved: true }, select: { contactType: true, contactValue: true } },
    },
  });
}

export async function getPublishedCommodities() {
  await connection();
  return prisma.commodity.findMany({ where: { status: "published", publishedAt: { lte: new Date() } }, orderBy: { name: "asc" } });
}

export async function getPublishedFarmerGroups() {
  await connection();
  return prisma.farmerGroup.findMany({ where: { status: "published", publishedAt: { lte: new Date() } }, orderBy: { name: "asc" }, include: { dusun: { select: { name: true } } } });
}

export async function getPublishedFarmerGroup(slug: string) {
  await connection();
  return prisma.farmerGroup.findFirst({
    where: { slug, status: "published", publishedAt: { lte: new Date() } },
    include: {
      dusun: { select: { name: true } },
      contacts: { where: { publicationApproved: true }, select: { contactType: true, contactValue: true } },
      commodities: { include: { commodity: { select: { name: true, slug: true, status: true } } } },
    },
  });
}

export async function getPublishedOfficials() {
  await connection();
  return prisma.official.findMany({
    where: { status: "published" },
    orderBy: [{ positionTitle: "asc" }, { fullName: "asc" }],
    include: { dusun: { select: { name: true, slug: true } } },
  });
}

export async function getPublishedOfficial(slug: string) {
  await connection();
  return prisma.official.findFirst({
    where: { slug, status: "published", publishedAt: { lte: new Date() } },
    include: { dusun: { select: { name: true, slug: true } } },
  });
}

export async function getPublishedDusun(slug: string) {
  await connection();
  return prisma.dusun.findFirst({
    where: { slug, status: "published" },
    include: { officials: { where: { status: "published", positionTitle: "Punduh" }, select: { fullName: true }, take: 1 } },
  });
}
