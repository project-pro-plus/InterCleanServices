import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug, getRelatedPosts } from "@/lib/posts";
import { formatDate } from "@/shared/dates";
import { imageUrl } from "@/shared/images";
import { absoluteUrl } from "@/shared/site-url";
import { site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/blog/PostCard";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

// Rendered on each request: blog posts come from MongoDB and must show as
// soon as they are published.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  return {
    title: { absolute: post.seoTitle ? post.seoTitle : `${post.title} | ${site.name}` },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      images: [{ url: post.featuredImage, width: 1200, height: 675, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [post.featuredImage] },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post, 3);
  const url = absoluteUrl(`/blog/${post.slug}`);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: [absoluteUrl(post.featuredImage)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo-full.svg") } },
  };

  return (
    <>
      <JsonLd data={schema} />
      <article>
        <header className="bg-navy text-white">
          <div className="container-site max-w-4xl py-14 sm:py-20">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm">
              <ol className="flex flex-wrap items-center gap-1.5 text-[#CFE0EA]">
                <li>
                  <Link href="/" className="hover:text-white hover:underline">Home</Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <Icon name="chevron-right" className="size-3.5" />
                  <Link href="/blog" className="hover:text-white hover:underline">Blog</Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <Icon name="chevron-right" className="size-3.5" />
                  <span aria-current="page" className="line-clamp-1 text-white">{post.title}</span>
                </li>
              </ol>
            </nav>
            <p className="mb-4 inline-block rounded-full bg-aqua px-3 py-1 text-sm font-semibold text-ink">{post.category}</p>
            <h1 className="text-3xl leading-tight text-white sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg text-[#DCE7EF]">{post.excerpt}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-[#CFE0EA]">
              <Icon name="calendar" className="size-4" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </p>
          </div>
        </header>

        <div className="container-site max-w-4xl">
          <div className="relative -mt-0 aspect-[16/9] overflow-hidden rounded-b-3xl bg-light sm:rounded-3xl sm:mt-10">
            <Image src={imageUrl(post.featuredImage)} alt={post.title} fill fetchPriority="high" sizes="(min-width: 1024px) 56rem, 100vw" className="object-cover" />
          </div>

          <div className="prose-ics mx-auto max-w-3xl py-12" dangerouslySetInnerHTML={{ __html: post.content }} />

          <footer className="mx-auto max-w-3xl border-t border-line py-8">
            <ShareButtons url={url} title={post.title} />
          </footer>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bg-light" aria-labelledby="related-heading">
          <div className="container-site">
            <h2 id="related-heading" className="mb-8 text-3xl">
              Related articles
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.id}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
