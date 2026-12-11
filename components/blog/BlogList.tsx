import { notFound } from "next/navigation";
import { getPostsPage } from "@/lib/posts";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { PostCard } from "./PostCard";
import { Pagination } from "./Pagination";

/** Shared body of /blog and /blog/page/[page]. */
export async function BlogList({ page }: { page: number }) {
  const { posts, totalPages } = await getPostsPage(page);
  if (page > 1 && page > totalPages) notFound();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Cleaning tips, guides and news"
        description="Practical carpet and soft-furnishing care advice for fresher, healthier workplaces from the team at Inter-Clean Services (Pvt) Ltd."
        crumbs={page > 1 ? [{ label: "Blog", href: "/blog" }, { label: `Page ${page}` }] : [{ label: "Blog" }]}
      />
      <section className="section">
        <div className="container-site">
          {posts.length === 0 ? (
            <p className="rounded-2xl bg-light p-10 text-center text-lg text-muted">New articles are coming soon. Please check back later.</p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.id}>
                  <PostCard post={p} headingLevel="h2" />
                </li>
              ))}
            </ul>
          )}
          <Pagination page={page} totalPages={totalPages} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
