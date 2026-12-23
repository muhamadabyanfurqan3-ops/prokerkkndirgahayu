/** Resolve media from the project's public directory for static hosting. */
export function getPublicMediaUrl(path: string | null | undefined): string {
  if (!path) return "/images/placeholder.svg";
  return path.startsWith("/") ? path : `/${path}`;
}
