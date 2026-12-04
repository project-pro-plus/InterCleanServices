import { isPlaceholder, site } from "@/content/site";
import { serviceCategories } from "@/content/services";
import { absoluteUrl, siteUrl } from "./site-url";

/** LocalBusiness structured data (placeholders are left out automatically). */
export function localBusinessSchema() {
  const sameAs = Object.values(site.social).filter((u) => !isPlaceholder(u));
  const address: Record<string, string> = { "@type": "PostalAddress", addressCountry: site.address.country };
  if (!isPlaceholder(site.address.full)) address.streetAddress = site.address.street;
  if (!isPlaceholder(site.address.locality)) address.addressLocality = site.address.locality;

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    additionalType: "https://schema.org/LocalBusiness",
    knowsAbout: ["Commercial carpet cleaning", "Sofa and upholstery cleaning", "Curtain cleaning", "Blind cleaning"],
    "@id": `${siteUrl()}/#business`,
    name: site.name,
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: siteUrl(),
    logo: absoluteUrl("/brand/logo-full.png"),
    image: absoluteUrl("/images/og-default.jpg"),
    telephone: site.phoneE164,
    email: site.email,
    address,
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    openingHours: site.hoursSchema,
    employee: { "@type": "Person", name: site.contactPerson.name, jobTitle: site.contactPerson.role },
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Non-janitorial cleaning services for corporate clients",
      itemListElement: serviceCategories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        itemListElement: c.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.summary },
        })),
      })),
    },
  };
}
