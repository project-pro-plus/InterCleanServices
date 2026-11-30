import type { Metadata } from "next";
import Link from "next/link";
import { serviceCategories, serviceGroups, serviceHref } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { CategoryCard } from "@/components/services/CategoryCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Cleaning Services",
  description:
    "Office and janitorial, deep and post-construction, sofa and mattress, carpet and curtain, and car-seat upholstery cleaning across Sri Lanka.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Cleaning Services | Inter Clean Services", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Professional cleaning for every space"
        description="Corporate cleaning programmes for workplaces and specialist home cleaning for the furniture and fabrics you live with every day."
        crumbs={[{ label: "Services" }]}
      />

      {serviceGroups.map((group) => {
        const cats = serviceCategories.filter((c) => c.group === group);
        return (
          <section key={group} className={`section ${group === "Home" ? "bg-light" : ""}`} aria-labelledby={`group-${group}`}>
            <div className="container-site">
              <div className="mb-10 max-w-2xl">
                <p className="eyebrow">{group === "Corporate" ? "For businesses" : "For homes"}</p>
                <h2 id={`group-${group}`} className="text-3xl sm:text-4xl">
                  {group} cleaning
                </h2>
                <p className="mt-3 text-lg text-muted">
                  {group === "Corporate"
                    ? "For offices, banks, hotels, schools, hospitals and apartment complexes."
                    : "For homeowners and renters who want fresh, hygienic furniture, fabrics and vehicles."}
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cats.map((c) => (
                  <CategoryCard key={c.slug} category={c} headingLevel="h3" />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section" aria-labelledby="all-services">
        <div className="container-site">
          <h2 id="all-services" className="mb-8 text-3xl sm:text-4xl">
            All services at a glance
          </h2>
          <div className="overflow-hidden rounded-2xl border border-line">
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
                      <td className="hidden px-5 py-4 md:table-cell">
                        {c.name} <span className="text-sm text-muted">({c.group})</span>
                      </td>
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
