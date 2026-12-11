import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICE_TYPE, getCategory, quoteHref, serviceCategories, serviceHref } from "@/content/services";
import { imageUrl } from "@/shared/images";
import { absoluteUrl } from "@/shared/site-url";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { CriNote } from "@/components/ui/CriNote";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { OpenFromHash } from "@/components/services/OpenFromHash";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const title = `Corporate ${category.name}`;
  return {
    title,
    description: `${category.summary} Non-janitorial service for corporate clients island-wide in Sri Lanka.`,
    alternates: { canonical: `/services/${category.slug}` },
    openGraph: {
      title: `${title} | Inter-Clean Services`,
      description: category.summary,
      url: `/services/${category.slug}`,
      images: [{ url: category.image, width: 1672, height: 941, alt: category.imageAlt }],
    },
  };
}

export default async function CategoryPage({ params }: PageProps<"/services/[category]">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const others = serviceCategories.filter((c) => c.slug !== category.slug);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: category.services.flatMap((s) =>
      s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    ),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: category.name,
    serviceType: category.name,
    audience: { "@type": "BusinessAudience", audienceType: "Corporate clients" },
    description: category.summary,
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    provider: { "@id": `${absoluteUrl("/")}#business` },
    url: absoluteUrl(`/services/${category.slug}`),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <OpenFromHash />
      <PageHero
        eyebrow={category.featured ? `Core service · ${SERVICE_TYPE}` : SERVICE_TYPE}
        title={category.name}
        description={category.tagline}
        crumbs={[{ label: "Services", href: "/services" }, { label: category.name }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={quoteHref(category.services[0].slug)} className="btn-primary">
            Get a Free Quote <Icon name="arrow-right" />
          </Link>
          <a href="#services-list" className="btn-outline-light">
            View services
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Overview</p>
            <p className="text-xl leading-relaxed text-body">{category.intro}</p>
            {category.slug === "carpet-cleaning" && <CriNote className="mt-6" />}
            <ul className="mt-6 space-y-2">
              {category.services.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="link inline-flex items-center gap-2">
                    <Icon name="arrow-right" className="size-4" /> {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lift">
            <Image src={imageUrl(category.image)} alt={category.imageAlt} fill fetchPriority="high" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="services-list" className="section bg-light pt-12 sm:pt-16" aria-label={`${category.name} services`}>
        <div className="container-site space-y-6">
          <p className="text-muted">Select a service to see what is included, our process, who it is for and common questions.</p>
          {category.services.map((s, i) => (
            <ServiceDetails key={s.slug} service={s} defaultOpen={i === 0 && category.services.length === 1} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="other-services">
        <div className="container-site">
          <h2 id="other-services" className="mb-8 text-2xl sm:text-3xl">
            Other services
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={serviceHref(c.slug)} className="card flex h-full items-center gap-4 p-5 transition-shadow hover:shadow-lift">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-100 text-aqua-700">
                    <Icon name={c.icon} className="size-6" />
                  </span>
                  <span>
                    {c.featured && <span className="block text-xs font-semibold tracking-wider text-aqua-700 uppercase">Core service</span>}
                    <span className="font-heading font-semibold text-navy">{c.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={`Need ${category.name.toLowerCase()}?`}
        quoteHref={quoteHref(category.services[0].slug)}
        serviceName={category.name.toLowerCase()}
      />
    </>
  );
}
