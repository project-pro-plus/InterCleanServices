import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/session";
import { adminBase } from "@/lib/auth/admin-path";
import { emptyPost } from "@/lib/admin-posts";
import { blogCategories } from "@/content/blog";
import { blogImages } from "@/content/blog-images.generated";
import { AdminShell } from "@/components/admin/AdminShell";
import { PostEditor } from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireAdmin();
  const base = adminBase();
  return (
    <AdminShell base={base} title="New post">
      <PostEditor base={base} post={emptyPost()} categories={blogCategories} images={blogImages} />
    </AdminShell>
  );
}
