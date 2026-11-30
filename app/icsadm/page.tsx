import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { adminBase } from "@/lib/auth/admin-path";
import { connectDB } from "@/lib/db";
import { Post } from "@/models/Post";
import { formatDate } from "@/shared/dates";
import { AdminShell } from "@/components/admin/AdminShell";
import { DeletePostButton } from "@/components/admin/DeletePostButton";
import { Icon } from "@/components/ui/Icon";

export const dynamic = "force-dynamic";
// The layout's title template does not apply to a page in the same segment.
export const metadata: Metadata = { title: { absolute: "Posts | ICS Admin" } };

type Row = { _id: { toString(): string }; title: string; slug: string; status: string; category: string; publishedAt: Date; updatedAt: Date };

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const base = adminBase();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";

  let posts: Row[] = [];
  let loadError = false;
  try {
    await connectDB();
    // A RegExp object (not a "$" operator) built from escaped text: safe from injection.
    const filter = q ? { title: new RegExp(escapeRegex(q), "i") } : {};
    posts = await Post.find(filter).sort({ updatedAt: -1 }).limit(200).select("title slug status category publishedAt updatedAt").lean<Row[]>();
  } catch (err) {
    console.error("[admin] dashboard load failed:", err instanceof Error ? err.message : "unknown error");
    loadError = true;
  }

  const notice = sp.deleted ? "Post deleted." : sp.error ? "Something went wrong. Please try again." : null;
  const now = new Date();

  return (
    <AdminShell base={base} title="Blog posts">
      {notice && (
        <p role="status" className={`mb-6 rounded-xl p-3 ${sp.error ? "bg-red-50 text-red-800" : "bg-aqua-100 text-navy"}`}>
          {notice}
        </p>
      )}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <form method="get" role="search" className="flex w-full max-w-md gap-2">
          <label htmlFor="q" className="sr-only">
            Search posts by title
          </label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Search by title..." className="field py-2.5" maxLength={100} />
          <button type="submit" className="btn-navy px-4" aria-label="Search">
            <Icon name="search" />
          </button>
        </form>
        <Link href={`${base}/posts/new`} className="btn-primary">
          <Icon name="plus" /> New post
        </Link>
      </div>

      {loadError ? (
        <p className="rounded-xl bg-red-50 p-4 text-red-800">Could not load posts. Check the database connection and try again.</p>
      ) : posts.length === 0 ? (
        <p className="card p-8 text-center text-muted">{q ? `No posts match "${q}".` : "No posts yet. Create your first post."}</p>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line bg-light text-navy">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Title</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                <th scope="col" className="px-4 py-3 font-semibold">Publish date</th>
                <th scope="col" className="px-4 py-3 font-semibold">Updated</th>
                <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {posts.map((p) => {
                const id = p._id.toString();
                const scheduled = p.status === "published" && new Date(p.publishedAt) > now;
                return (
                  <tr key={id} className="align-top hover:bg-light/60">
                    <td className="px-4 py-3">
                      <Link href={`${base}/posts/${id}/edit`} className="font-semibold text-navy hover:underline">
                        {p.title}
                      </Link>
                      <span className="block text-xs text-muted">/blog/{p.slug}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                          p.status === "published" ? (scheduled ? "bg-amber-100 text-amber-900" : "bg-[#E4F4E5] text-[#1E5E22]") : "bg-[#E8EDF2] text-navy"
                        }`}
                      >
                        {p.status === "published" ? (scheduled ? "Scheduled" : "Published") : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3">{p.category}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatDate(p.publishedAt)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatDate(p.updatedAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap justify-end gap-1">
                        <Link href={`${base}/posts/${id}/edit`} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-light">
                          <Icon name="edit" className="size-4" /> Edit
                        </Link>
                        <Link href={`${base}/posts/${id}/preview`} target="_blank" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-light">
                          <Icon name="eye" className="size-4" /> Preview
                        </Link>
                        <DeletePostButton id={id} title={p.title} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}
