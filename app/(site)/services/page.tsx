import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_TYPE, serviceCategories, serviceHref } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { CategoryCard } from "@/components/services/CategoryCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Corporate Carpet, Sofa, Curtain and Blind Cleaning",
  description:
    "Non-janitorial specialist cleaning for corporate clients across Sri Lanka: carpet deep cleaning, stain removal and maintenance, plus sofa, curtain and blind cleaning.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Non-Janitorial Services | Inter Clean Services", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={SERVICE_TYPE}
        title="Specialist cleaning for corporate spaces"
        description="Carpet cleaning is our core service, supported by sofa, curtain and blind cleaning, all delivered on-site by trained technicians with professional equipment."
        crumbs={[{ label: "Services" }]}
      />

      <section className="section" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">For businesses and organisations</p>
            <h2 id="services-heading" className="text-3xl sm:text-4xl">
              Our services
            </h2>
            <p className="mt-3 text-lg text-muted">
              For offices, banks, hotels, schools, hospitals, showrooms and other corporate premises.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((c) => (
              <CategoryCard key={c.slug} category={c} headingLevel="h3" />
            ))}
          </div>
          <div className="mt-10 flex gap-4 rounded-2xl border border-line bg-light p-6">
            <Icon name="check-circle" className="mt-0.5 size-6 shrink-0 text-aqua-700" />
            <p className="text-body">
              <strong className="text-navy">{SERVICE_TYPE}, for corporate clients only.</strong> We are specialists in carpet,
              sofa, curtain and blind cleaning. We do not provide janitorial staff or daily office cleaning, and we do not clean
              private homes.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-light" aria-labelledby="all-services">
        <div className="container-site">
          <h2 id="all-services" className="mb-8 text-3xl sm:text-4xl">
            All services at a glance
          </h2>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">List of all cleaning services by category</caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-heading font-semibold">Service</th>
                  <th scope="col" className="hidden px-5 py-4 font-heading font-semibold md:table-cell">Category</th>
                  <th scope="col" className="px-5 py-4 font-heading font-semibold">
                    <span className="sr-only">Link</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {serviceCategories.flatMap((c) =>
                  c.services.map((s) => (
                    <tr key={s.slug} className="hover:bg-light">
                      <th scope="row" className="px-5 py-4 font-semibold text-navy">
                        {s.name}
                        <span className="mt-1 block text-sm font-normal text-muted">{s.summary}</span>
                      </th>
                      <td className="hidden px-5 py-4 md:table-cell">{c.name}</td>
                      <td className="px-5 py-4 text-right">
                        <Link href={serviceHref(c.slug, s.slug)} className="link inline-flex items-center gap-1 text-sm whitespace-nowrap">
                          Details<span className="sr-only"> about {s.name}</span> <Icon name="arrow-right" className="size-4" />
                        </Link>
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
