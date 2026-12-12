export function getPublicMediaUrl(key: string) {
  const publicBase = process.env.R2_PUBLIC_URL?.replace(/\/$/, "");
  return publicBase ? `${publicBase}/${key}` : `/uploads/${key.split("/").map(encodeURIComponent).join("/")}`;
}
