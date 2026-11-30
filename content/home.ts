export const hero = {
  title: "Professional cleaning for spaces that matter",
  description:
    "From offices, banks and hotels to sofas, mattresses and car seats, Inter Clean Services has delivered deep, reliable cleaning across Sri Lanka for over four decades, with trained teams and modern equipment.",
  /** Landscape photo for laptops/desktops (1672x941). */
  image: "/images/hero/hero-office-clean.webp",
  /** Portrait photo for phones and portrait tablets (941x1672). */
  mobileImage: "/images/hero/hero-office-clean-mobile.webp",
  imageAlt: "Two cleaners in blue uniforms polishing a marble office lobby floor and cleaning a glass wall",
};

// SAMPLE - VERIFY: confirm these claims (vetting, equipment, supervisor checks) are accurate.
export const whyChooseUs = [
  {
    title: "Trained, vetted teams",
    text: "Every cleaner is trained in methods, chemical safety and site rules before working on your premises.",
    icon: "shield",
  },
  {
    title: "Professional equipment",
    text: "Hot-water extraction machines, floor scrubbers and HEPA vacuums for results ordinary cleaning cannot match.",
    icon: "machine",
  },
  {
    title: "Fast response",
    text: "Send an enquiry and we will contact you within 2 hours during business hours with next steps.",
    icon: "clock",
  },
  {
    title: "Island-wide service",
    text: "We serve homes and businesses across Sri Lanka, with flexible scheduling including after hours and weekends.",
    icon: "map",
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
  { name: "Hospitals", icon: "hospital", image: "/images/industries/hospitals-clinics.png" },
  { name: "Apartment complexes", icon: "apartment", image: "/images/industries/apartment-complexes.png" },
  { name: "Homeowners and renters", icon: "home", image: "/images/industries/homeowners-renters.jpg" },
  { name: "Retail and showrooms", icon: "store", image: "/images/industries/retail-showrooms.png" },
] as const;

export type IndustryIcon = (typeof industries)[number]["icon"];
export type BenefitIcon = (typeof whyChooseUs)[number]["icon"];
