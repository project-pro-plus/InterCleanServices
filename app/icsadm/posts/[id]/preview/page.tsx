import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { adminBase } from "@/lib/auth/admin-path";
import { getPostForAdmin } from "@/lib/admin-posts";
import { sanitizePostHtml } from "@/lib/sanitize";
import { formatDate } from "@/shared/dates";
import { imageUrl } from "@/shared/images";
import { Icon } from "@/components/ui/Icon";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Preview" };

export default async function PreviewPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const base = adminBase();
  const { id } = await params;
  const post = await getPostForAdmin(id);
  if (!post) notFound();

  return (
    <div className="bg-white">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-[#FFF8E6] px-4 py-3 text-[#5C3D00] shadow-card">
        <p className="flex items-center gap-2 font-semibold">
          <Icon name="eye" /> Preview - {post.status === "published" ? "published" : "draft (not visible to the public)"}
        </p>
        <Link href={`${base}/posts/${post.id}/edit`} className="btn-navy min-h-10 px-4 py-2 text-sm">
          <Icon name="edit" className="size-4" /> Back to editor
        </Link>
      </div>
      <article>
        <header className="bg-navy text-white">
          <div className="container-site max-w-4xl py-14 sm:py-20">
            <p className="mb-4 inline-block rounded-full bg-aqua px-3 py-1 text-sm font-semibold text-ink">{post.category}</p>
            <h1 className="text-3xl leading-tight text-white sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg text-[#DCE7EF]">{post.excerpt}</p>
            <p className="mt-6 text-sm text-[#CFE0EA]">{formatDate(post.publishedAtDate)}</p>
          </div>
        </header>
        <div className="container-site max-w-4xl">
          <div className="relative aspect-[16/9] overflow-hidden bg-light sm:mt-10 sm:rounded-3xl">
            <Image src={imageUrl(post.featuredImage)} alt={post.title} fill sizes="(min-width: 1024px) 56rem, 100vw" className="object-cover" />
          </div>
          <div className="prose-ics mx-auto max-w-3xl py-12" dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.content) }} />
        </div>
      </article>
    </div>
  );
}
