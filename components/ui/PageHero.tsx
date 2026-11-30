import Image from "next/image";
import Link from "next/link";
import { imageUrl } from "@/shared/images";
import { Icon } from "./Icon";

interface Crumb {
  label: string;
  href?: string;
}

/** Background photo for every inner-page banner. Its left side is solid navy (#003258). */
const HERO_IMAGE = "/images/hero/hero-common-pages.webp";

/**
 * Title banner used at the top of inner pages, with breadcrumbs.
 * The banner height follows its content; the photo covers it anchored to the
 * top-right corner, so the person stays visible and the bottom is cropped.
 */
export function PageHero({
  title,
  description,
  eyebrow,
  crumbs = [],
  children,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-[#003258] text-white">
      <Image
        src={imageUrl(HERO_IMAGE)}
        alt=""
        fill
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-right-top"
      />
      {/* Keeps the text readable where it overlaps the photo (stronger on small screens). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#003258]/80 md:bg-transparent md:bg-linear-to-r md:from-[#003258] md:from-40% md:via-[#003258]/60 md:via-60% md:to-transparent"
      />
      <div className="container-site relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <ol className="flex flex-wrap items-center gap-1.5 text-[#CFE0EA]">
            {trail.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <Icon name="chevron-right" className="size-3.5" />}
                {c.href && i < trail.length - 1 ? (
                  <Link href={c.href} className="hover:text-white hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-aqua-300 uppercase">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl leading-tight text-white sm:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#DCE7EF]">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
