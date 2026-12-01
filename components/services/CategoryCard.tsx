import Image from "next/image";
import Link from "next/link";
import type { ServiceCategory } from "@/content/services";
import { serviceHref } from "@/content/services";
import { imageUrl } from "@/shared/images";
import { Icon } from "@/components/ui/Icon";

export function CategoryCard({ category, headingLevel = "h3" }: { category: ServiceCategory; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="card group reveal relative flex h-full cursor-pointer flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <div className="relative aspect-[3/2] overflow-hidden bg-light">
        <Image
          src={imageUrl(category.image)}
          alt={category.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
        <span
          className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase ${
            category.featured ? "bg-aqua-700 text-white" : "bg-white/95 text-navy"
          }`}
        >
          {category.featured ? "Core service" : "Corporate"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-aqua-100 text-aqua-700">
            <Icon name={category.icon} className="size-6" />
          </span>
          <Heading className="text-xl">
            {/* Stretched link: its ::after covers the whole card, so a click anywhere opens the category. */}
            <Link
              href={serviceHref(category.slug)}
              className="group-hover:text-aqua-700 after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:[outline:3px_solid_var(--color-aqua-700)] focus-visible:after:[outline-offset:-3px]"
            >
              {category.name}
            </Link>
          </Heading>
        </div>
        <p className="flex-1 text-muted">{category.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {category.services.map((s) => (
            <li key={s.slug}>
              <Link href={serviceHref(category.slug, s.slug)} className="relative z-10 inline-block rounded-full border border-line px-3 py-1 text-sm text-navy hover:border-navy">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
        {/* Visual cue only - the whole card is already a link via the heading. */}
        <span aria-hidden="true" className="link mt-5 inline-flex items-center gap-1 self-start text-sm group-hover:text-navy">
          See More <Icon name="arrow-right" className="size-4" />
        </span>
      </div>
    </article>
  );
}
