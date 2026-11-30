import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { Icon } from "@/components/ui/Icon";
import { serviceCategories, serviceHref } from "@/content/services";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteChrome>
        <section className="section">
          <div className="container-site max-w-3xl text-center">
            <div className="mx-auto mb-8 flex size-24 items-center justify-center rounded-full bg-aqua-100 text-aqua-700">
              <Icon name="sparkle" className="size-12" />
            </div>
            <p className="eyebrow">Error 404</p>
            <h1 className="text-4xl sm:text-5xl">This page has been swept away</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              The page you are looking for does not exist or has moved. Try one of the links below.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="btn-navy">
                Back to home
              </Link>
              <Link href="/contact" className="btn-primary">
                Contact us <Icon name="arrow-right" />
              </Link>
            </div>
            <h2 className="mt-14 text-xl">Popular services</h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {serviceCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={serviceHref(c.slug)} className="inline-block rounded-full border border-line px-4 py-2 text-navy hover:border-navy">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </SiteChrome>
    </div>
  );
}
