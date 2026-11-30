import Link from "next/link";
import { logoutAction } from "@/app/icsadm/actions";
import { Logo } from "@/components/layout/Logo";
import { Icon } from "@/components/ui/Icon";

export function AdminShell({ base, children, title }: { base: string; title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-3">
          <Link href={base} className="flex items-center gap-3" aria-label="Admin dashboard">
            <Logo />
            <span className="hidden rounded-full bg-navy px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase sm:inline">Blog admin</span>
          </Link>
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-1 text-sm">
            <Link href={base} className="rounded-lg px-3 py-2 font-semibold text-navy hover:bg-light">
              Posts
            </Link>
            <Link href={`${base}/posts/new`} className="rounded-lg px-3 py-2 font-semibold text-navy hover:bg-light">
              New post
            </Link>
            <Link href={`${base}/change-password`} className="rounded-lg px-3 py-2 font-semibold text-navy hover:bg-light">
              Change password
            </Link>
            <a href="/" target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 font-semibold text-navy hover:bg-light">
              View site
            </a>
            <form action={logoutAction}>
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-semibold text-red-700 hover:bg-red-50">
                <Icon name="logout" className="size-4" /> Log out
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
