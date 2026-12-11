/**
 * Single place that turns an image path into a URL.
 *
 * Images in /public are stored as paths like "/images/blog/default.webp".
 * Blog images uploaded from the admin live in a private Cloudflare R2 bucket
 * and are stored as paths like "/media/blog/abc123.webp".
 */
export function imageUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return path.startsWith("/") ? path : `/${path}`;
}

export const DEFAULT_BLOG_IMAGE = "/images/blog/default.webp";
export const DEFAULT_OG_IMAGE = "/images/og-default.jpg";

/** Largest blog image the admin may upload (kept under Netlify's request limit). */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export const UPLOADED_IMAGE_PREFIX = "/media/blog/";
export const UPLOADED_IMAGE_FILE = /^[a-z0-9-]+\.webp$/;

export const isUploadedImage = (path: string) =>
  path.startsWith(UPLOADED_IMAGE_PREFIX) && UPLOADED_IMAGE_FILE.test(path.slice(UPLOADED_IMAGE_PREFIX.length));
