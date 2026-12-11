import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { carpetFocus, hero, whyChooseUs } from "@/content/home";
import { SERVICE_TYPE, quoteHref, serviceCategories, serviceHref } from "@/content/services";
import { galleryItems } from "@/content/gallery";
import { site } from "@/content/site";
import { getLatestPosts } from "@/lib/posts";
import { imageUrl } from "@/shared/images";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/ui/CtaBand";
import { CategoryCard } from "@/components/services/CategoryCard";
import { PostCard } from "@/components/blog/PostCard";
import { BeforeAfterSlider } from "@/components/gallery/BeforeAfterSlider";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";
import { CertifiedChemicals } from "@/components/ui/CertifiedChemicals";
import { positioning } from "@/content/chemicals";

// Rendered on each request: blog posts come from MongoDB and must show as
// soon as they are published.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} | Corporate Carpet Cleaning Specialists in Sri Lanka`,
  },
  alternates: { canonical: "/" },
};

// Art-directed hero: portrait photo for phones/portrait tablets, landscape photo for wider screens.
const heroImageBase = { alt: "", sizes: "100vw", quality: 75 } as const;
const heroDesktop = getImageProps({
  ...heroImageBase,
  src: imageUrl(hero.image),
  width: 1774,
  height: 887,
}).props;
const heroMobile = getImageProps({
  ...heroImageBase,
  src: imageUrl(hero.mobileImage),
  width: 768,
  height: 1376,
  fetchPriority: "high",
  loading: "eager",
}).props;

export default async function HomePage() {
  const posts = await getLatestPosts(3);
  const preview = galleryItems.slice(0, 2);

  return (
    <>
      {/* Hero */}
      {/* Fills the first screen (minus the header) on every device; text and spacing
          scale with the screen height so the buttons are always visible. */}
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden bg-light md:bg-navy portrait:justify-start lg:min-h-[calc(100svh-7.5rem)]">
        <picture>
          <source
            media="(orientation: landscape)"
            srcSet={heroDesktop.srcSet}
            sizes={heroDesktop.sizes}
          />
          <img
            {...heroMobile}
            alt={hero.imageAlt}
            className="absolute inset-0 -z-10 size-full object-cover object-[50%_75%] landscape:object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-light/95 via-light/85 to-light/60 md:from-navy-900/90 md:via-navy-900/70 md:to-navy-900/30 md:landscape:bg-gradient-to-r md:landscape:from-navy-900/90 md:landscape:via-navy/70 md:landscape:to-navy/10"
        />
        <div className="hero-pad container-site">
          <div className="max-w-2xl xl:max-w-3xl">
            <p className="hero-tag inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-aqua-700 ring-1 ring-line md:bg-white/10 md:text-aqua-300 md:ring-white/20">
              {site.tagline}
            </p>
            <h1 className="hero-title text-navy-900 md:text-white">
              <span className="md:hidden">{hero.mobileTitle}</span>
              <span className="hidden md:inline">{hero.title}</span>
            </h1>
            <p className="hero-lead text-body md:text-[#E1ECF3]">
              <span className="md:hidden">{hero.mobileDescription}</span>
              <span className="hidden md:inline">{hero.description}</span>
            </p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary grow sm:grow-0">
                Contact Us <Icon name="arrow-right" />
              </Link>
              <Link
                href="/services"
                className="btn-outline grow sm:grow-0 md:border-white md:text-white md:hover:bg-white md:hover:text-navy"
              >
                Our Services
              </Link>
            </div>
            <ul className="hero-points flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6 text-body md:text-[#E1ECF3]">
              {positioning.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon
                    name="check-circle"
                    className="size-5 shrink-0 text-aqua-700 md:text-aqua"
                  />{" "}
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service categories */}
      <section className="section" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-4xl">
              <p className="eyebrow">{SERVICE_TYPE}</p>
              <h2
                id="services-heading"
                className="text-3xl leading-tight sm:text-4xl"
              >
                Specialist cleaning for corporate premises
              </h2>
              <p className="mt-4 text-lg text-muted">
                Carpet cleaning is our core service, supported by sofa, curtain
                and blind cleaning, each delivered on-site by trained technicians
                with professional equipment.
              </p>
            </div>
            <Link href="/services" className="btn-outline shrink-0">
              View all services
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Carpet focus */}
      <section className="section bg-light" aria-labelledby="carpet-heading">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lift">
            <Image
              src={imageUrl(carpetFocus.image)}
              alt={carpetFocus.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">{carpetFocus.eyebrow}</p>
            <h2 id="carpet-heading" className="text-3xl leading-tight sm:text-4xl">
              {carpetFocus.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{carpetFocus.text}</p>
            <ul className="mt-6 space-y-3">
              {carpetFocus.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Icon name="check-circle" className="mt-0.5 size-5 shrink-0 text-green-600" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={serviceHref("carpet-cleaning")} className="btn-primary grow sm:grow-0">
                Carpet cleaning services <Icon name="arrow-right" />
              </Link>
              <Link href={quoteHref("carpet-cleaning")} className="btn-outline grow sm:grow-0">
                Inquire for carpet cleaning
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Certified chemicals */}
      <CertifiedChemicals />

      {/* Why choose us */}
      <section className="section" aria-labelledby="why-heading">
        <div className="container-site">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Why choose us</p>
            <h2 id="why-heading" className="text-3xl leading-tight sm:text-4xl">
              A cleaning partner you can rely on
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="card reveal p-7">
                <div className="flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-aqua-300">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <h3 className="text-xl">{item.title}</h3>
                </div>
                <p className="mt-4 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section bg-light" aria-labelledby="industries-heading">
        <div className="container-site">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <p className="eyebrow">Industries we serve</p>
            <h2
              id="industries-heading"
              className="text-3xl leading-tight sm:text-4xl"
            >
              Trusted by organisations across Sri Lanka
            </h2>
            <p className="mt-4 text-lg text-muted">
              Carpet and soft-furnishing care planned around the standards and
              operating hours of each sector.
            </p>
          </div>
          <IndustriesGrid />
        </div>
      </section>

      {/* Before / after preview */}
      <section
        className="section bg-navy text-white"
        aria-labelledby="results-heading"
      >
        <div className="container-site">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-aqua-300 uppercase">
                Real results
              </p>
              <h2
                id="results-heading"
                className="text-3xl leading-tight text-white sm:text-4xl"
              >
                See the difference
              </h2>
              <p className="mt-4 text-lg text-[#DCE7EF]">
                Drag the slider to compare before and after a professional
                clean.
              </p>
            </div>
            <Link href="/gallery" className="btn-outline-light shrink-0">
              View full gallery
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {preview.map((item) => (
              <figure key={item.id}>
                <BeforeAfterSlider
                  {...item}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <figcaption className="mt-3 font-heading font-semibold text-white">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Latest posts */}
      <section className="section" aria-labelledby="blog-heading">
        <div className="container-site">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Cleaning tips and news</p>
              <h2
                id="blog-heading"
                className="text-3xl leading-tight sm:text-4xl"
              >
                From our blog
              </h2>
            </div>
            <Link href="/blog" className="btn-outline shrink-0">
              All articles
            </Link>
          </div>
          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl bg-light p-8 text-center text-muted">
              New articles are coming soon.
            </p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
