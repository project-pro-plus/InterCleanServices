import Link from "next/link";
import { logoutAction } from "@/app/icsadm/actions";
import { Logo, LogoMark } from "@/components/layout/Logo";
import { Icon } from "@/components/ui/Icon";

// On phones the header is one row: logo mark + icon-only buttons (labels stay
// available to screen readers and as a tooltip). From `sm` up, the full logo and
// text labels show.
const item = "inline-flex items-center gap-1.5 rounded-lg p-2.5 font-semibold sm:px-3 sm:py-2";
const label = "max-sm:sr-only";

export function AdminShell({ base, children, title }: { base: string; title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-site flex items-center justify-between gap-3 py-3 sm:flex-wrap sm:gap-4">
          <Link href={base} className="flex shrink-0 items-center gap-3" aria-label="Admin dashboard">
            <span className="sm:hidden">
              <LogoMark className="size-10" />
            </span>
            <span className="hidden sm:block">
              <Logo />
            </span>
            <span className="hidden rounded-full bg-navy px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase sm:inline">Blog admin</span>
          </Link>
          <nav aria-label="Admin" className="flex items-center gap-0.5 text-sm sm:flex-wrap sm:gap-1">
            <Link href={base} title="Posts" className={`${item} text-navy hover:bg-light`}>
              <Icon name="document" className="size-5 sm:hidden" />
              <span className={label}>Posts</span>
            </Link>
            <Link href={`${base}/posts/new`} title="New post" className={`${item} text-navy hover:bg-light`}>
              <Icon name="plus" className="size-5 sm:hidden" />
              <span className={label}>New post</span>
            </Link>
            <Link href={`${base}/change-password`} title="Change password" className={`${item} text-navy hover:bg-light`}>
              <Icon name="lock" className="size-5 sm:hidden" />
              <span className={label}>Change password</span>
            </Link>
            <a href="/" target="_blank" rel="noopener noreferrer" title="View site" className={`${item} text-navy hover:bg-light`}>
              <Icon name="eye" className="size-5 sm:hidden" />
              <span className={label}>View site</span>
            </a>
            <form action={logoutAction}>
              <button type="submit" title="Log out" className={`${item} text-red-700 hover:bg-red-50`}>
                <Icon name="logout" className="size-5 sm:size-4" />
                <span className={label}>Log out</span>
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="container-site py-8 sm:py-10">
        <h1 className="mb-8 text-3xl">{title}</h1>
        {children}
      </main>
    </>
  );
}
