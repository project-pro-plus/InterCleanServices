import type { Metadata } from "next";
import { serviceCategories, serviceSlugs } from "@/content/services";
import { hasSocialLinks, isPlaceholder, mailHref, site, telHref } from "@/content/site";
import { whatsappHref } from "@/shared/whatsapp";
import { PageHero } from "@/components/ui/PageHero";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ContactForm, type ServiceOptionGroup } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us - Get a Free Quote",
  description: `Request a free quote for corporate carpet, sofa, curtain or blind cleaning from Inter-Clean Services (Pvt) Ltd. Call or WhatsApp ${site.phoneDisplay} or e-mail ${site.email}. We reply within 2 hours.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Inter-Clean Services", url: "/contact" },
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const requested = (await searchParams).service;
  const preselected = typeof requested === "string" && serviceSlugs.includes(requested) ? requested : "";
  const groups: ServiceOptionGroup[] = serviceCategories.map((c) => ({
    group: c.name,
    options: c.services.map((s) => ({ value: s.slug, label: s.name })),
  }));
  const addressIsPlaceholder = isPlaceholder(site.address.full);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${site.address.full}, ${site.address.countryName}`)}&output=embed`;

  const cards = [
    { icon: <Icon name="phone" className="size-6" />, label: "Call us", value: site.phoneDisplay, href: telHref },
    { icon: <WhatsAppIcon className="size-6" />, label: "WhatsApp", value: site.phoneDisplay, href: whatsappHref(), external: true },
    { icon: <Icon name="mail" className="size-6" />, label: "Email", value: site.email, href: mailHref },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Get a free, no-obligation quote"
        description="Fill in the form, call or WhatsApp us. We will contact you within 2 hours during business hours."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div id="quote" className="card p-6 sm:p-10">
            <h2 className="text-2xl sm:text-3xl">Request a quote</h2>
            <p className="mt-2 mb-8 text-muted">Tell us a little about your premises and we will prepare a clear, fixed quotation. We serve corporate clients only.</p>
            <ContactForm serviceGroups={groups} preselected={preselected} />
          </div>

          <aside className="space-y-6" aria-label="Contact details">
            <ul className="grid gap-4">
              {cards.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card flex items-center gap-4 p-5 transition-shadow hover:shadow-lift"
                  >
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-aqua-300">{c.icon}</span>
                    <span>
                      <span className="block text-sm font-semibold text-muted">{c.label}</span>
                      <span className="font-heading text-lg font-semibold break-all text-navy">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg">
                <Icon name="map-pin" className="size-5 text-aqua-700" /> Office
              </h2>
              <p className="mt-2 font-semibold text-navy">{site.legalName}</p>
              <p className={`mt-1 ${addressIsPlaceholder ? "italic text-muted" : ""}`}>{site.address.full}</p>
              <p className="mt-1 text-muted">Service area: {site.serviceArea}</p>
              <h2 className="mt-5 flex items-center gap-2 text-lg">
                <Icon name="clock" className="size-5 text-aqua-700" /> Opening hours
              </h2>
              <ul className="mt-2 space-y-1">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="font-semibold text-navy">{h.time}</span>
                  </li>
                ))}
              </ul>
              {hasSocialLinks && (
                <>
                  <h2 className="mt-5 text-lg">Follow us</h2>
                  <SocialLinks className="mt-3" />
                </>
              )}
              <p className="mt-5 text-sm text-muted">
                Contact person: {site.contactPerson.name}, {site.contactPerson.role}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-16 sm:pb-24" aria-labelledby="map-heading">
        <div className="container-site">
          <h2 id="map-heading" className="mb-6 text-2xl sm:text-3xl">
            Find us
          </h2>
          {addressIsPlaceholder ? (
            <div className="flex min-h-64 w-full flex-col items-center justify-center rounded-3xl sm:aspect-[16/7] border-2 border-dashed border-navy/40 bg-light p-8 text-center">
              <Icon name="map" className="size-12 text-aqua-700" />
              <p className="mt-4 font-heading text-xl font-semibold text-navy">Google Map placeholder</p>
              <p className="mt-2 max-w-md text-muted">
                The map will appear here once the office address ({site.address.full}) is added in <code>content/site.ts</code>.
              </p>
            </div>
          ) : (
            <iframe
              title={`Map showing ${site.name} office`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full rounded-3xl border-0 shadow-card sm:h-auto sm:aspect-[16/7]"
              allowFullScreen
            />
          )}
        </div>
      </section>
    </>
  );
}
