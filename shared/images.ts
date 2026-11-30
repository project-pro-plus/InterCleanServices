/**
 * Single place that turns an image path into a URL.
 *
 * Today every image lives in /public and is served by this site, so the path
 * is returned unchanged. When Cloudflare R2 (or any CDN) is added later, only
 * this helper (plus `images.remotePatterns` in next.config.ts) needs to change;
 * pages and data files keep using paths like "/images/blog/default.webp".
 */
export function imageUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return path.startsWith("/") ? path : `/${path}`;
}

export const DEFAULT_BLOG_IMAGE = "/images/blog/default.webp";
export const DEFAULT_OG_IMAGE = "/images/og-default.jpg";
