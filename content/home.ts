export const hero = {
  title: "Professional Carpet & Upholstery Cleaning, Deep Cleaning. Trusted for Over Four Decades",
  description:
    "Professional carpet and upholstery deep cleaning for offices, banks, hotels and other corporate premises across Sri Lanka, using internationally certified chemicals. Non-janitorial specialists in carpets, sofas, curtains and blinds, trusted for over four decades.",
  /** Shorter heading and description for phones. */
  mobileTitle: "Professional Carpet & Upholstery Cleaning",
  mobileDescription:
    "Professional deep cleaning for corporate premises across Sri Lanka. Specialists in carpets, sofas, curtains and blinds, using internationally certified chemicals. Trusted for over 40 years.",
  /** Landscape photo for laptops/desktops (1774x887). */
  image: "/images/hero/hero-office-clean.webp",
  /** Portrait photo for phones and portrait tablets (768x1376). */
  mobileImage: "/images/hero/hero-office-clean-mobile.webp",
  imageAlt: "Technician in a navy uniform deep cleaning an office carpet with a hot-water extraction machine",
};

// SAMPLE - VERIFY: confirm these claims (vetting, equipment, supervisor checks) are accurate.
export const whyChooseUs = [
  {
    title: "Trained, vetted teams",
    text: "Every technician is trained in carpet and fabric care, chemical safety and site rules before working on your premises.",
    icon: "shield",
  },
  {
    title: "Professional equipment",
    text: "Hot-water extraction machines, low-moisture carpet systems, HEPA vacuums and air movers for results ordinary cleaning cannot match.",
    icon: "machine",
  },
  {
    title: "Fast response",
    text: "Send an enquiry and we will contact you within 2 hours during business hours with next steps.",
    icon: "clock",
  },
  {
    title: "No disruption to business",
    text: "We serve corporate premises island-wide and work after hours or on weekends, so carpets are dry before your team returns.",
    icon: "calendar",
  },
  {
    title: "Clear, fixed quotes",
    text: "You receive a written scope and price before we start. No hidden extras.",
    icon: "document",
  },
  {
    title: "Quality checked",
    text: "Supervisors inspect our work and you always have a single contact person for feedback.",
    icon: "check",
  },
] as const;

export const industries = [
  { name: "Corporate offices", icon: "building", image: "/images/industries/corporate-offices.png" },
  { name: "Banks", icon: "bank", image: "/images/industries/banks.png" },
  { name: "Hotels", icon: "hotel", image: "/images/industries/hotels.png" },
  { name: "Schools", icon: "school", image: "/images/industries/schools.png" },
  { name: "Hospitals and clinics", icon: "hospital", image: "/images/industries/hospitals-clinics.png" },
  { name: "Retail and showrooms", icon: "store", image: "/images/industries/retail-showrooms.png" },
] as const;

export type IndustryIcon = (typeof industries)[number]["icon"];
export type BenefitIcon = (typeof whyChooseUs)[number]["icon"];

/** Home page section that puts the core service, carpet cleaning, up front. */
// SAMPLE - VERIFY: confirm methods and scheduling claims.
export const carpetFocus = {
  eyebrow: "Our core service",
  title: "Expert carpet cleaning for high-traffic workplaces",
  text: "Commercial carpet is one of the biggest investments in a workplace. Regular professional cleaning removes the grit that wears fibres down, keeps colours bright and helps carpets last for years longer.",
  points: [
    "Fitted (wall-to-wall) carpets and carpet tiles",
    "Hot-water extraction and low-moisture cleaning",
    "Traffic-lane, stain and spot treatment",
    "After-hours and weekend work, dry by the next morning",
  ],
  image: "/images/about/core-service-section.webp",
  imageAlt: "Inter-Clean technician giving a thumbs up beside a carpet extraction machine on a clean office carpet",
};
