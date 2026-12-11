import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogList } from "@/components/blog/BlogList";

// Rendered on each request: blog posts come from MongoDB and must show as
// soon as they are published.
export const dynamic = "force-dynamic";

function parsePage(raw: string): number | null {
  if (!/^\d{1,4}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 1 ? n : null;
}

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  const n = parsePage(page);
  return {
    title: `Blog - Page ${n ?? ""}`,
    description: "More cleaning tips, guides and news from Inter-Clean Services.",
    alternates: { canonical: `/blog/page/${n}` },
  };
}

export default async function BlogPagedPage({ params }: PageProps<"/blog/page/[page]">) {
  const { page } = await params;
  const n = parsePage(page);
  if (!n) notFound();
  if (n === 1) permanentRedirect("/blog");
  return <BlogList page={n} />;
}
