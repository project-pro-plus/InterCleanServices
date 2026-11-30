import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/shared/dates";
import { imageUrl } from "@/shared/images";
import type { PostSummary } from "@/lib/posts";

export function PostCard({ post, headingLevel = "h3" }: { post: PostSummary; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-light" tabIndex={-1} aria-hidden="true">
        <Image
          src={imageUrl(post.featuredImage)}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="rounded-full bg-aqua-100 px-3 py-1 font-semibold text-aqua-700">{post.category}</span>
          <time dateTime={post.publishedAt} className="text-muted">
            {formatDate(post.publishedAt)}
          </time>
        </div>
        <Heading className="text-xl leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-aqua-700">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-3 flex-1 text-muted">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="link mt-5 inline-flex items-center gap-1 self-start text-sm">
          Read more<span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  );
}
