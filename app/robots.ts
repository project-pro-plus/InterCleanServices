import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/shared/site-url";

// The private admin path is deliberately NOT listed here (listing it would reveal it).
// Admin pages send "noindex" headers and meta tags instead.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
