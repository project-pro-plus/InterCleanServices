import "server-only";
import { connectDB } from "./db";
import { Post } from "@/models/Post";
import { toColomboLocalInput } from "@/shared/dates";
import { DEFAULT_BLOG_IMAGE } from "@/shared/images";
import { blogCategories } from "@/content/blog";
import type { EditorPost } from "@/components/admin/PostEditor";

type Lean = {
  _id: { toString(): string };
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  status: "draft" | "published";
  publishedAt: Date;
  updatedAt: Date;
  seoTitle?: string;
  seoDescription?: string;
  featuredImage?: string;
};

/** Loads any post (draft or published) for the admin. Caller must have checked the session. */
export async function getPostForAdmin(id: string): Promise<(EditorPost & { publishedAtDate: Date; updatedAt: Date }) | null> {
  if (!/^[a-f0-9]{24}$/.test(id)) return null;
  await connectDB();
  const p = await Post.findById(id).lean<Lean>();
  if (!p) return null;
  return {
    id: p._id.toString(),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    content: p.content,
    category: p.category,
    status: p.status,
    publishedAt: toColomboLocalInput(new Date(p.publishedAt)),
    publishedAtDate: new Date(p.publishedAt),
    updatedAt: new Date(p.updatedAt),
    seoTitle: p.seoTitle ?? "",
    seoDescription: p.seoDescription ?? "",
    featuredImage: p.featuredImage || DEFAULT_BLOG_IMAGE,
  };
}

export function emptyPost(): EditorPost {
  return {
    id: "",
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: blogCategories[0],
    status: "published",
    publishedAt: toColomboLocalInput(new Date()),
    seoTitle: "",
    seoDescription: "",
    featuredImage: DEFAULT_BLOG_IMAGE,
  };
}
