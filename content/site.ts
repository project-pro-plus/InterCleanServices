/**
 * Company details used across the site. Edit this file to change contact
 * information. Values written as [LIKE THIS] are labelled placeholders that
 * must be replaced before launch (see README > "Placeholders to replace").
 */

export const PLACEHOLDER_PATTERN = /^\[.*\]$/;
export const isPlaceholder = (value: string) => PLACEHOLDER_PATTERN.test(value.trim());

export const site = {
  name: "Inter-Clean Services",
  legalName: "Inter-Clean Services (Pvt) Ltd.",
  shortName: "ICS",
  tagline: "Excellence in Every Clean",
  description:
    "Non-janitorial specialist cleaning for corporate clients across Sri Lanka: carpet deep cleaning first, plus sofa, curtain and blind cleaning. Trained technicians, professional equipment and fast quotes.",
  domain: "interclean.lk",
  contactPerson: { name: "Jothiyraj Muthalisamy", role: "CEO" },
  email: "sales@interclean.lk",
  phoneDisplay: "+94 77 594 6040",
  phoneE164: "+94775946040",
  whatsappNumber: "94775946040",
  serviceArea: "Island-wide, Sri Lanka",
  // Office address (also used for Google Maps and structured data)
  address: {
    full: "No 27, Layards Road, Colombo 05",
    street: "No 27, Layards Road",
    locality: "Colombo 05",
    country: "LK",
    countryName: "Sri Lanka",
  },
  // No social media profiles yet. Replace a [PLACEHOLDER] with the real
  // profile URL and its icon appears automatically; until then nothing is shown.
  social: {
    facebook: "[FACEBOOK URL]",
    instagram: "[INSTAGRAM URL]",
    tiktok: "[TIKTOK URL]",
  },
  // Opening hours shown in the footer, contact page and schema
  hours: [
    { days: "Mon - Fri", time: "8:00 AM - 5:00 PM" },
    { days: "Saturday", time: "8:00 AM - 12:00 PM" },
    { days: "Sunday", time: "By appointment" },
  ],
  hoursSchema: ["Mo-Fr 08:00-17:00", "Sa 08:00-12:00"],
  responseTime: "We will contact you within 2 hours",
} as const;

export const hasSocialLinks = Object.values(site.social).some((url) => !isPlaceholder(url));

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;
/** Opens the office location in Google Maps. */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.full}, ${site.address.countryName}`,
)}`;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;
