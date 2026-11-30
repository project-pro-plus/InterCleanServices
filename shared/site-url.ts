/** Public site origin (not a secret). Fixed to the production domain. */
export const SITE_URL = "https://interclean.lk";

export function siteUrl(): string {
  return SITE_URL;
}

export function absoluteUrl(path = "/"): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
