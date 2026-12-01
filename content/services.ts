/**
 * Single source of truth for services.
 *
 * Inter Clean Services provides NON-JANITORIAL specialist cleaning for
 * CORPORATE clients only: carpet floors (the core service), sofas, curtains
 * and blinds. No homes, janitorial staff, hard-floor/tile, mattress or
 * vehicle cleaning.
 *
 * SAMPLE - VERIFY: durations, drying times and cleaning frequencies in the FAQ
 * answers below are typical industry figures, not company-confirmed facts.
 * Lines marked "SAMPLE - VERIFY" must be checked before launch. The services
 * overview page, the category pages, the header dropdown, the footer, the
 * contact-form service list and the sitemap are all generated from this file.
 */

/** Shown wherever the type of service is named (hero, footer, services page). */
export const SERVICE_TYPE = "Non-Janitorial Services";

export interface ProcessStep {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  summary: string;
  description: string;
  included: string[];
  process: ProcessStep[];
  whoFor: string[];
  faqs: Faq[];
}

export type CategoryIcon = "carpet" | "sofa" | "blinds";

export interface ServiceCategory {
  slug: string;
  name: string;
  /** The core service: listed first and labelled "Core service". */
  featured?: boolean;
  icon: CategoryIcon;
  tagline: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    featured: true,
    icon: "carpet",
    tagline: "Our core service: deep-cleaned carpet floors for corporate spaces",
    summary:
      "Deep extraction cleaning, stain removal and scheduled maintenance for fitted carpets and carpet tiles in offices, banks, hotels and other corporate premises.",
    intro:
      "Carpet floors take more punishment than any other surface in a workplace. Grit, coffee, ink and everyday foot traffic grind into the pile, dulling colours and shortening the life of an expensive asset. Carpet cleaning is our specialism: trained technicians, professional extraction equipment and after-hours scheduling, so your floors look fresh and are dry before your team returns.",
    image: "/images/services/carpet-cleaning.jpg",
    imageAlt: "Freshly cleaned grey carpet floor in an open-plan corporate office",
    services: [
      {
        slug: "carpet-cleaning",
        name: "Carpet Deep Cleaning",
        summary: "Hot-water extraction deep cleaning of fitted (wall-to-wall) carpets and carpet tiles across your premises.",
        description:
          "Our deep cleaning lifts ground-in soil, stains and odours from the base of the pile. We pre-vacuum, pre-treat traffic lanes and spots, agitate the fibres and then flush and extract the dirt with professional hot-water extraction machines. The result is a brighter, cleaner, healthier carpet floor, without disrupting your working day.",
        included: [
          "Pre-vacuuming with commercial HEPA vacuums to remove loose grit",
          "Pre-treatment of traffic lanes, entrances and spots",
          "Agitation to loosen ground-in soil from the pile",
          "Hot-water extraction or low-moisture cleaning, matched to the carpet",
          "Deodorising treatment",
          "Pile grooming and air movers for even, faster drying",
          "Furniture moved and replaced where agreed",
        ],
        process: [
          { title: "Site survey", text: "We measure the carpeted area, check the carpet type and note stains, high-traffic routes and access times." },
          { title: "Fixed quotation", text: "You receive a written scope, schedule and fixed price for the work." },
          { title: "Deep clean", text: "Our team pre-treats, agitates and extracts, working after hours or on weekends where needed." },
          { title: "Dry and hand over", text: "Air movers speed up drying and a supervisor walks the area with you before we leave." },
        ],
        whoFor: ["Corporate offices", "Banks and branch networks", "Hotels, ballrooms and banquet halls", "Boardrooms and conference centres", "Schools, universities and auditoriums", "Showrooms and retail spaces"],
        faqs: [
          { q: "How is carpet cleaning priced?", a: "Carpet cleaning is priced by area (square feet) and carpet condition. Send us the approximate area or a floor plan for a quick quote." },
          // SAMPLE - VERIFY
          { q: "How long until staff can walk on the carpet?", a: "Light foot traffic is fine after a few hours. Full drying usually takes 4 to 8 hours, and we use air movers to speed this up." },
          { q: "Can you clean outside our business hours?", a: "Yes. We regularly clean in the evenings, overnight and on weekends so the carpet is dry by the next working day." },
          { q: "Do you clean carpet tiles as well as fitted carpet?", a: "Yes. We clean both wall-to-wall carpet and modular carpet tiles. We only clean carpet floors; we do not clean hard floors such as ceramic tiles or marble." },
        ],
      },
      {
        slug: "carpet-stain-removal",
        name: "Carpet Stain and Spot Removal",
        summary: "Targeted treatment of coffee, tea, ink, oil and other stains on office carpets.",
        description:
          "Spills happen in every workplace. Our technicians identify the type of stain and the carpet fibre, then use the right professional spotting agents to remove it safely, without spreading the mark or damaging the colour. Ideal between scheduled deep cleans or before an important visit or event.",
        included: [
          "Stain and fibre identification",
          "Colour-fastness test in a hidden area",
          "Professional spotting agents for each stain type",
          "Extraction of residue so stains do not wick back",
          "Advice on first-response care for future spills",
        ],
        process: [
          { title: "Assess", text: "We check the stain type, age and the carpet fibre." },
          { title: "Test", text: "A hidden area is tested to make sure the treatment is safe for the colour." },
          { title: "Treat", text: "The stain is treated with the correct spotting agent and gently worked out." },
          { title: "Rinse and extract", text: "Residue is rinsed and extracted so the spot stays clean as it dries." },
        ],
        whoFor: ["Offices and reception areas", "Meeting rooms and boardrooms", "Hotels and function venues", "Banks and customer service halls"],
        faqs: [
          { q: "Can every stain be removed?", a: "Most stains are removed or greatly reduced. Some old or permanent stains, such as dye or bleach damage, may not come out fully; we will tell you honestly before we start." },
          { q: "Can you treat just a few spots?", a: "Yes. We can visit for spot treatment only, or include it in a scheduled carpet maintenance programme." },
        ],
      },
      {
        slug: "carpet-maintenance",
        name: "Scheduled Carpet Maintenance",
        summary: "A planned programme of interim and deep carpet cleaning that keeps high-traffic floors looking their best all year.",
        description:
          "Regular, planned care is the most cost-effective way to protect commercial carpet. We agree a schedule with you that combines fast-drying interim cleaning for busy areas with periodic deep extraction for the whole floor, so your carpets never reach the point of looking tired. One contact person, documented visits and a fixed monthly or per-visit fee.",
        included: [
          "Carpet condition survey and traffic-zone map",
          "Agreed schedule: monthly, quarterly or as you need",
          "Low-moisture interim cleaning for entrances and corridors",
          "Periodic full hot-water extraction deep cleaning",
          "Spot and stain treatment on every visit",
          "Visit report after each service",
        ],
        process: [
          { title: "Survey", text: "We map high, medium and low traffic zones across your carpeted areas." },
          { title: "Programme", text: "You receive a written schedule, scope and fixed fee for the year." },
          { title: "Scheduled visits", text: "Our team cleans each zone at the agreed frequency, outside your working hours." },
          { title: "Review", text: "We report on every visit and review the programme with you regularly." },
        ],
        whoFor: ["Corporate head offices", "Bank branch networks", "Hotels and hospitality groups", "Hospitals and clinics (administrative areas)", "Educational institutions"],
        faqs: [
          // SAMPLE - VERIFY
          { q: "How often should office carpets be cleaned?", a: "We usually recommend interim cleaning of high-traffic areas every 1 to 3 months and a full deep clean every 6 to 12 months. We will suggest a schedule after the survey." },
          { q: "Is this a janitorial contract?", a: "No. We provide non-janitorial specialist carpet care only. We do not supply daily cleaning staff." },
          { q: "Is there a minimum contract period?", a: "No fixed minimum. Programmes are agreed in writing to suit your premises and budget." },
        ],
      },
    ],
  },
  {
    slug: "sofa-cleaning",
    name: "Sofa Cleaning",
    icon: "sofa",
    tagline: "Fresh, hygienic seating for reception areas, lounges and offices",
    summary:
      "On-site deep cleaning of fabric and leather sofas in receptions, lobbies, lounges, waiting areas and executive offices.",
    intro:
      "Reception and lounge sofas are the first thing visitors sit on, and they collect dust, body oils, food spills and odours that vacuuming cannot remove. Our technicians clean them on-site, after hours if needed, using professional extraction machines and dedicated leather care, so your seating looks and feels fresh.",
    image: "/images/services/sofa-cleaning.jpg",
    imageAlt: "Technician cleaning a grey fabric sofa with an extraction machine",
    services: [
      {
        slug: "sofa-cleaning",
        name: "Fabric Sofa Cleaning",
        summary: "Deep extraction cleaning of fabric sofas, lounge seating and cushions on your premises.",
        description:
          "We identify the fabric and choose the right method: hot-water extraction for most fabrics and low-moisture cleaning for delicate materials. Stains, body oils and odours are lifted from deep inside the fibres, leaving seating clean, fresh and soft.",
        included: [
          "Fabric check and colour-fastness test",
          "Dry vacuuming of seats, backs, arms and crevices",
          "Pre-treatment of stains and heavily soiled areas",
          "Hot-water extraction or low-moisture cleaning, depending on fabric",
          "Deodorising and grooming of the fabric",
          "Advice on drying time and aftercare",
        ],
        process: [
          { title: "Inspect", text: "We check the fabric type, stains and condition, and test a hidden area." },
          { title: "Pre-treat", text: "Stains and soiled areas are pre-treated with suitable solutions." },
          { title: "Deep clean", text: "Dirt is flushed out and extracted with professional machines." },
          { title: "Dry and finish", text: "We remove excess moisture, groom the fabric and explain the drying time." },
        ],
        whoFor: ["Reception and lobby areas", "Executive offices and lounges", "Hotel lobbies and lounges", "Waiting areas in banks and clinics"],
        faqs: [
          // SAMPLE - VERIFY
          { q: "How long does a fabric sofa take to dry?", a: "Usually 4 to 8 hours, depending on fabric and ventilation. We can clean after hours so seating is ready the next morning." },
          { q: "How do I describe our sofas for a quote?", a: "Tell us how many sofas and seats there are (for example three 3-seaters and four armchairs), the fabric if known, and send photos on WhatsApp for the fastest quote." },
        ],
      },
      {
        slug: "leather-sofa-cleaning",
        name: "Leather Sofa Cleaning",
        summary: "Gentle cleaning and conditioning of leather and faux-leather sofas and seating.",
        description:
          "Leather needs different care from fabric. We clean the surface with dedicated leather cleaners to remove body oils, grime and marks, then condition it to keep it supple and help prevent cracking, so executive and lobby seating keeps its premium look.",
        included: [
          "Leather type check and test in a hidden area",
          "Dry vacuuming of seams and crevices",
          "Cleaning with pH-balanced leather cleaners",
          "Gentle agitation of soiled areas and seams",
          "Leather conditioning",
        ],
        process: [
          { title: "Inspect", text: "We identify the leather finish and check for wear, cracks or colour loss." },
          { title: "Clean", text: "Dedicated leather cleaners lift grime and body oils from the surface and seams." },
          { title: "Condition", text: "A conditioner is applied to nourish the leather and keep it supple." },
          { title: "Finish", text: "Seating is wiped down and ready to use almost immediately." },
        ],
        whoFor: ["Executive offices and boardrooms", "Hotel lobbies and VIP lounges", "Corporate reception areas", "Showrooms"],
        faqs: [
          { q: "Can leather seating be used straight away?", a: "Yes. Leather cleaning uses very little moisture, so seating can be used almost immediately." },
          { q: "Can you repair torn or faded leather?", a: "No. We clean and condition leather. Repairs and re-colouring need a specialist upholsterer." },
        ],
      },
    ],
  },
  {
    slug: "curtain-blind-cleaning",
    name: "Curtain and Blind Cleaning",
    icon: "blinds",
    tagline: "Fresher curtains and blinds, cleaned on-site",
    summary:
      "On-site cleaning of curtains, drapes and window blinds in offices, boardrooms, hotels and function halls, without taking them down.",
    intro:
      "Curtains and blinds trap dust, pollen, smoke and odours that make a room feel stale, and taking them down for washing is slow and disruptive. We clean most curtains and blinds while they are still hanging, restoring freshness and improving the air your staff and guests breathe.",
    image: "/images/services/curtain-blind-cleaning.jpg",
    imageAlt: "Technician steam cleaning hanging curtains on-site",
    services: [
      {
        slug: "curtain-cleaning",
        name: "Curtain Cleaning",
        summary: "On-site steam and extraction cleaning of curtains and drapes, without taking them down.",
        description:
          "We clean most curtains and drapes while they are still hanging, using steam and low-moisture extraction. This removes dust, allergens and odours without the risk of shrinkage that comes with machine washing, and without leaving your windows bare.",
        included: [
          "Fabric check and colour-fastness test",
          "Dry vacuuming to remove surface dust",
          "On-site steam or low-moisture extraction cleaning",
          "Spot treatment where possible",
          "Deodorising and fabric finishing",
        ],
        process: [
          { title: "Check fabric", text: "We confirm the fabric type and test a hidden area for colour-fastness." },
          { title: "Dust removal", text: "Curtains are vacuumed top to bottom to remove loose dust." },
          { title: "Clean on-site", text: "We steam or extraction-clean the curtains while they are hanging." },
          { title: "Finish", text: "Curtains are straightened and left to dry, usually within a few hours." },
        ],
        whoFor: ["Offices and boardrooms", "Hotels and function halls", "Auditoriums and conference centres", "Hospitals and clinics"],
        faqs: [
          { q: "Do you need to take the curtains down?", a: "No, most curtains are cleaned while hanging. Very delicate or heavily soiled fabrics may need special handling, which we will discuss with you." },
          { q: "Will the curtains shrink?", a: "On-site cleaning uses controlled moisture and does not soak the fabric, which greatly reduces the risk of shrinkage." },
          { q: "How do I describe curtains for a quote?", a: "Tell us the number of panels and their approximate height and width, or send photos on WhatsApp." },
        ],
      },
      {
        slug: "blind-cleaning",
        name: "Blind Cleaning",
        summary: "On-site cleaning of vertical, roller and Venetian blinds in offices and commercial buildings.",
        description:
          "Blinds collect a surprising amount of dust and grime, especially near air-conditioners and busy roads. We clean vertical fabric blinds, roller blinds and Venetian blinds in place, slat by slat, using methods suited to each material, so they look clean and operate smoothly.",
        included: [
          "Blind type and material check",
          "Dry dust removal from slats, rails and cords",
          "Steam or low-moisture cleaning of fabric vertical and roller blinds",
          "Wipe-down cleaning of aluminium and PVC Venetian slats",
          "Spot treatment of marks where possible",
        ],
        process: [
          { title: "Survey", text: "We count the blinds, note the types and sizes and agree access times." },
          { title: "Dust", text: "Loose dust is removed from every slat, rail and cord." },
          { title: "Clean in place", text: "Each blind is cleaned with a method suited to its material." },
          { title: "Check", text: "Blinds are realigned and checked for smooth operation before we leave." },
        ],
        whoFor: ["Open-plan offices", "Meeting rooms and boardrooms", "Banks and customer service areas", "Hospitals and clinics"],
        faqs: [
          { q: "Do the blinds have to be removed?", a: "No. Most blinds are cleaned while installed. We will tell you during the survey if any need to be taken down." },
          { q: "How do I describe blinds for a quote?", a: "Tell us the number of blinds, their type (vertical, roller or Venetian) and approximate sizes, or send photos on WhatsApp." },
        ],
      },
    ],
  },
];

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({ ...service, category })),
);

export function getCategory(slug: string) {
  return serviceCategories.find((c) => c.slug === slug);
}

export function getService(slug: string) {
  return allServices.find((s) => s.slug === slug);
}

export function serviceHref(categorySlug: string, serviceSlug?: string) {
  return serviceSlug ? `/services/${categorySlug}#${serviceSlug}` : `/services/${categorySlug}`;
}

export function quoteHref(serviceSlug?: string) {
  return serviceSlug ? `/contact?service=${encodeURIComponent(serviceSlug)}#quote` : "/contact#quote";
}

/** Slugs accepted by the contact form (plus "other"). */
export const serviceSlugs: [string, ...string[]] = ["other", ...allServices.map((s) => s.slug)];
