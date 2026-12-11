import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";

// Rendered on each request: blog posts come from MongoDB and must show as
// soon as they are published.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog - Cleaning Tips and News",
  description: "Carpet care advice, sofa, curtain and blind care guides, workplace tips and company news from Inter-Clean Services (Pvt) Ltd.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog | Inter-Clean Services", url: "/blog" },
};

export default function BlogPage() {
  return <BlogList page={1} />;
}
