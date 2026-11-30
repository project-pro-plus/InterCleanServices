import "server-only";
import { connectDB, op } from "./db";
import { Post } from "@/models/Post";
import { POSTS_PER_PAGE } from "@/content/blog";
import { DEFAULT_BLOG_IMAGE } from "@/shared/images";
import { sanitizePostHtml } from "./sanitize";

/** Plain, serialisable post shape used by pages. */
export interface PostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
}

export interface PostFull extends PostSummary {
  content: string;
  status: "draft" | "published";
  seoTitle: string;
  seoDescription: string;
}

type LeanPost = {
  _id: { toString(): string };
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: Date;
  updatedAt?: Date;
  featuredImage?: string;
  content?: string;
  status?: "draft" | "published";
  seoTitle?: string;
  seoDescription?: string;
};

function toSummary(p: LeanPost): PostSummary {
  return {
    id: p._id.toString(),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    category: p.category,
    publishedAt: new Date(p.publishedAt).toISOString(),
    updatedAt: new Date(p.updatedAt ?? p.publishedAt).toISOString(),
    featuredImage: p.featuredImage || DEFAULT_BLOG_IMAGE,
  };
}

function toFull(p: LeanPost): PostFull {
  return {
    ...toSummary(p),
    content: sanitizePostHtml(p.content ?? ""),
    status: p.status ?? "draft",
    seoTitle: p.seoTitle ?? "",
    seoDescription: p.seoDescription ?? "",
  };
}

/** Filter for posts the public may see. */
const publishedFilter = () => ({ status: "published" as const, publishedAt: op({ $lte: new Date() }) });

const SUMMARY_FIELDS = "title slug excerpt category publishedAt updatedAt featuredImage";

const isBuildPhase = () => process.env.NEXT_PHASE === "phase-production-build";

/**
 * Database access for public pages.
 * - During `next build` without a reachable database we log a short message and
 *   return empty data, so the build still succeeds; pages refresh on the next
 *   revalidation or when the admin saves a post.
 * - At runtime errors are re-thrown: Next.js then keeps serving the last good
 *   cached page instead of caching an empty one, and visitors without a cached
 *   copy see the friendly error page (never a stack trace).
 * - `optional: true` is for small blog sections on pages that are NOT about the
 *   blog (the home page's "latest posts", "related posts"): there a database
 *   problem must never take the whole page down, so we show the fallback.
 */
async function safe<T>(label: string, fallback: T, fn: () => Promise<T>, { optional = false } = {}): Promise<T> {
  try {
    await connectDB();
    return await fn();
  } catch (err) {
    console.error(`[posts] ${label} failed:`, err instanceof Error ? err.message : "unknown error");
    if (optional || isBuildPhase()) return fallback;
    throw new Error("Blog data is temporarily unavailable");
  }
}

export async function getLatestPosts(limit = 3): Promise<PostSummary[]> {
  return safe(
    "getLatestPosts",
    [],
    async () => {
      const docs = await Post.find(publishedFilter()).sort({ publishedAt: -1 }).limit(limit).select(SUMMARY_FIELDS).lean<LeanPost[]>();
      return docs.map(toSummary);
    },
    { optional: true },
  );
}

export async function getPostsPage(page: number): Promise<{ posts: PostSummary[]; total: number; totalPages: number }> {
  return safe("getPostsPage", { posts: [], total: 0, totalPages: 0 }, async () => {
    const filter = publishedFilter();
    const [docs, total] = await Promise.all([
      Post.find(filter)
        .sort({ publishedAt: -1 })
        .skip((page - 1) * POSTS_PER_PAGE)
        .limit(POSTS_PER_PAGE)
        .select(SUMMARY_FIELDS)
        .lean<LeanPost[]>(),
      Post.countDocuments(filter),
    ]);
    return { posts: docs.map(toSummary), total, totalPages: Math.ceil(total / POSTS_PER_PAGE) };
  });
}

export async function getPublishedPostBySlug(slug: string): Promise<PostFull | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  return safe("getPublishedPostBySlug", null, async () => {
    const doc = await Post.findOne({ ...publishedFilter(), slug }).lean<LeanPost>();
    return doc ? toFull(doc) : null;
  });
}

export async function getRelatedPosts(post: PostSummary, limit = 3): Promise<PostSummary[]> {
  return safe("getRelatedPosts", [], async () => {
    const sameCategory = await Post.find({ ...publishedFilter(), category: post.category, slug: op({ $ne: post.slug }) })
      .sort({ publishedAt: -1 })
      .limit(limit)
      .select(SUMMARY_FIELDS)
      .lean<LeanPost[]>();
    let results = sameCategory;
    if (results.length < limit) {
      const exclude = [post.slug, ...results.map((r) => r.slug)];
      const more = await Post.find({ ...publishedFilter(), slug: op({ $nin: exclude }) })
        .sort({ publishedAt: -1 })
        .limit(limit - results.length)
        .select(SUMMARY_FIELDS)
        .lean<LeanPost[]>();
      results = [...results, ...more];
    }
    return results.map(toSummary);
  }, { optional: true });
}

/** Slugs + dates for the sitemap and static generation. */
export async function getAllPublishedSlugs(): Promise<{ slug: string; updatedAt: string }[]> {
  return safe("getAllPublishedSlugs", [], async () => {
    const docs = await Post.find(publishedFilter()).sort({ publishedAt: -1 }).select("slug updatedAt publishedAt").lean<LeanPost[]>();
    return docs.map((d) => ({ slug: d.slug, updatedAt: new Date(d.updatedAt ?? d.publishedAt).toISOString() }));
  });
}

export async function getPublishedCount(): Promise<number> {
  return safe("getPublishedCount", 0, () => Post.countDocuments(publishedFilter()));
}
