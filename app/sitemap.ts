import type { MetadataRoute } from "next";
import { serviceCategories } from "@/content/services";
import { getAllPublishedSlugs } from "@/lib/posts";
import { POSTS_PER_PAGE } from "@/content/blog";
import { absoluteUrl } from "@/shared/site-url";

// Rendered on each request: blog posts come from MongoDB and must show as
// soon as they are published.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = await getAllPublishedSlugs();
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...serviceCategories.map((c) => ({
      url: absoluteUrl(`/services/${c.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/gallery"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/blog"), lastModified: posts[0]?.updatedAt ? new Date(posts[0].updatedAt) : now, changeFrequency: "weekly", priority: 0.7 },
    ...Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
      url: absoluteUrl(`/blog/page/${i + 2}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
    { url: absoluteUrl("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: absoluteUrl("/privacy-policy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms-of-service"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...postPages];
}
