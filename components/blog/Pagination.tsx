import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export const blogPageHref = (page: number) => (page <= 1 ? "/blog" : `/blog/page/${page}`);

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Blog pages" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={blogPageHref(page - 1)} rel="prev" className="btn-outline px-4">
          <Icon name="chevron-left" /> Previous
        </Link>
      ) : null}
      <ul className="flex flex-wrap gap-2">
        {pages.map((p) => (
          <li key={p}>
            <Link
              href={blogPageHref(p)}
              aria-current={p === page ? "page" : undefined}
              aria-label={`Page ${p}`}
              className={`inline-flex size-11 items-center justify-center rounded-full font-semibold ${
                p === page ? "bg-navy text-white" : "border border-line text-navy hover:border-navy"
              }`}
            >
              {p}
            </Link>
          </li>
        ))}
      </ul>
      {page < totalPages ? (
        <Link href={blogPageHref(page + 1)} rel="next" className="btn-outline px-4">
          Next <Icon name="chevron-right" />
        </Link>
      ) : null}
    </nav>
  );
}
