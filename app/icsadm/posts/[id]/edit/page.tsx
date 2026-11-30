import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { adminBase } from "@/lib/auth/admin-path";
import { getPostForAdmin } from "@/lib/admin-posts";
import { blogCategories } from "@/content/blog";
import { blogImages } from "@/content/blog-images.generated";
import { AdminShell } from "@/components/admin/AdminShell";
import { PostEditor } from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const base = adminBase();
  const { id } = await params;
  const sp = await searchParams;
  const post = await getPostForAdmin(id);
  if (!post) notFound();

  const { publishedAtDate: _d, updatedAt: _u, ...editorPost } = post;
  const live = post.status === "published" && post.publishedAtDate <= new Date();

  return (
    <AdminShell base={base} title="Edit post">
      {live && (
        <p className="-mt-4 mb-6 text-sm">
          Live at{" "}
          <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="link">
            /blog/{post.slug}
          </a>
        </p>
      )}
      <PostEditor key={`${post.id}-${post.updatedAt.getTime()}`} base={base} post={editorPost} categories={blogCategories} images={blogImages} saved={Boolean(sp.saved)} />
    </AdminShell>
  );
}
