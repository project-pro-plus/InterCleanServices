/**
 * Single source of truth for services.
 *
 * SAMPLE - VERIFY: durations, drying times and cleaning frequencies in the FAQ
 * answers below are typical industry figures, not company-confirmed facts.
 * Lines marked "SAMPLE - VERIFY" must be checked before launch. The services overview page, the five
 * category pages, the header dropdown, the footer, the contact-form service
 * list and the sitemap are all generated from this file.
 */

export type ServiceGroup = "Corporate" | "Home";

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

export type CategoryIcon = "office" | "sparkle" | "sofa" | "carpet" | "car";

export interface ServiceCategory {
  slug: string;
  name: string;
  group: ServiceGroup;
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
    slug: "office-janitorial",
    name: "Office and Janitorial",
    group: "Corporate",
    icon: "office",
    tagline: "Clean, healthy workplaces every day",
    summary:
      "Scheduled office cleaning and long-term janitorial contracts for offices, banks, schools, hospitals and apartment complexes.",
    intro:
      "A clean workplace protects your staff, impresses your visitors and keeps your premises in good condition. Our trained crews follow a written checklist for every visit, use professional equipment and work around your business hours, so your team arrives to a fresh, hygienic space.",
    image: "/images/services/office-janitorial.jpg",
    imageAlt: "Cleaner wiping a desk in a bright modern office",
    services: [
      {
        slug: "office-cleaning",
        name: "Office Cleaning",
        summary: "Daily, weekly or one-off cleaning of workstations, meeting rooms, kitchens and washrooms.",
        description:
          "Our office cleaning service keeps every part of your workplace tidy and hygienic. We clean and disinfect desks, touch points, kitchens and washrooms, vacuum and mop floors, and empty bins, on a schedule that suits you: early morning, after hours or during the day.",
        included: [
          "Dusting and wiping of desks, shelves, partitions and office equipment exteriors",
          "Disinfection of high-touch points: door handles, switches, lift buttons, handrails",
          "Vacuuming of carpets and mopping of hard floors",
          "Kitchen and pantry cleaning, including sinks, counters and appliance exteriors",
          "Washroom cleaning, sanitising and restocking of consumables (if supplied)",
          "Emptying bins and replacing liners",
          "Interior glass and glass-partition spot cleaning",
        ],
        process: [
          { title: "Site visit", text: "We walk through your premises, note floor types, high-traffic areas and any special requirements." },
          { title: "Tailored plan", text: "You receive a written cleaning checklist, schedule and a fixed quotation." },
          { title: "Cleaning visits", text: "A trained, uniformed team cleans to the checklist using colour-coded cloths to prevent cross-contamination." },
          { title: "Quality check", text: "A supervisor inspects the work and you have one contact person for feedback." },
        ],
        whoFor: ["Corporate offices", "Banks and branch networks", "Co-working spaces", "Showrooms and retail back offices"],
        faqs: [
          { q: "Can you clean outside our working hours?", a: "Yes. We regularly clean early in the morning, in the evening and on weekends so your staff are not disturbed." },
          { q: "Do you bring your own equipment and chemicals?", a: "Yes. Our teams bring professional vacuum cleaners, mops and cleaning agents. Washroom consumables such as tissue and soap can be supplied by you or by us." },
          { q: "Is there a minimum contract period?", a: "No. You can book a one-off clean, or a regular schedule. Regular schedules receive better rates." },
        ],
      },
      {
        slug: "janitorial-contracts",
        name: "Janitorial Contracts",
        summary: "Dedicated on-site janitors with supervision, replacement cover and monthly reporting.",
        description:
          "For larger premises we provide full-time or part-time janitorial staff on a monthly contract. We recruit, train, equip and supervise the team, provide replacement staff for leave days, and report to you every month, so you get consistent results without managing cleaners yourself.",
        included: [
          "Dedicated janitors assigned to your site, in uniform with ID",
          "Supervisor visits and documented quality inspections",
          "Replacement staff for leave and absences",
          "Cleaning equipment, tools and chemicals as agreed in the contract",
          "Washroom hygiene programme and consumables management",
          "Periodic deep cleaning (floor scrubbing, high-level dusting) as scheduled",
          "Monthly service report and review meeting",
        ],
        process: [
          { title: "Requirement review", text: "We assess the area, foot traffic, operating hours and hygiene standards you need." },
          { title: "Staffing proposal", text: "You receive a proposal with the number of janitors, shift times, scope and monthly fee." },
          { title: "Mobilisation", text: "We brief and train the team on your site rules, safety requirements and checklists." },
          { title: "Ongoing management", text: "Supervisors inspect regularly and we review performance with you each month." },
        ],
        whoFor: ["Banks and financial institutions", "Hotels and hospitality", "Schools and universities", "Hospitals and clinics", "Apartment complexes and condominiums", "Factories and warehouses"],
        faqs: [
          { q: "Are your janitors trained?", a: "Yes. Every team member is trained in cleaning methods, chemical safety and site rules before starting, and receives refresher training." },
          { q: "What happens if a janitor is on leave?", a: "We provide a trained replacement so your premises are always covered." },
          { q: "Can the contract include deep cleaning?", a: "Yes. We can schedule periodic deep cleaning, floor scrubbing, carpet shampooing or upholstery cleaning as part of the contract." },
        ],
      },
    ],
  },
  {
    slug: "deep-post-construction",
    name: "Deep and Post-Construction",
    group: "Corporate",
    icon: "sparkle",
    tagline: "Top-to-bottom cleaning for a fresh start",
    summary:
      "Intensive deep cleaning and post-construction cleaning that removes dust, debris and built-up grime before you move in.",
    intro:
      "Some spaces need more than routine cleaning. Before moving in, after renovation or when hygiene standards have slipped, our deep-cleaning teams clean every surface from ceiling to floor, including the areas regular cleaning does not reach.",
    image: "/images/services/deep-post-construction.jpg",
    imageAlt: "Cleaning team working in a freshly renovated room",
    services: [
      {
        slug: "deep-cleaning",
        name: "Deep Cleaning",
        summary: "Detailed cleaning of every surface, fixture and hidden corner of homes, offices and commercial spaces.",
        description:
          "Deep cleaning goes far beyond a regular clean. We remove built-up dirt, grease, limescale and dust from walls, floors, fittings, kitchens and washrooms, and we clean behind and under furniture and appliances. It is ideal before moving in or out, after an event, or as a seasonal reset.",
        included: [
          "High-level dusting of ceilings, fans, light fittings and air-conditioner vents",
          "Wall spot cleaning, skirting boards, doors and door frames",
          "Kitchen degreasing: cabinets inside and out, tiles, hob and hood exterior",
          "Washroom descaling: tiles, grout, taps, showers and sanitary ware",
          "Machine scrubbing or mopping of hard floors",
          "Window frames, sills, grilles and interior glass",
          "Cleaning behind and under movable furniture and appliances",
        ],
        process: [
          { title: "Inspection", text: "We inspect the space and agree the scope, timing and any areas needing special care." },
          { title: "Preparation", text: "Furniture is protected or moved, and the team sets up equipment room by room." },
          { title: "Top-to-bottom clean", text: "We clean from high to low and from the back of each room to the exit, so dust never resettles on cleaned areas." },
          { title: "Final walk-through", text: "You inspect the result with our supervisor before we leave." },
        ],
        whoFor: ["Homes before moving in or out", "Offices and shops", "Hotels and guest houses", "Schools during vacations", "Clinics and hospitals"],
        faqs: [
          // SAMPLE - VERIFY
          { q: "How long does a deep clean take?", a: "It depends on size and condition. A typical three-bedroom house takes one day with a team of four; we give you a time estimate with the quote." },
          { q: "Do I need to be at home?", a: "Someone should let the team in and do a final check with the supervisor. You do not need to stay during the whole clean." },
          { q: "Do you use safe products?", a: "We use professional cleaning agents suited to each surface and follow the manufacturer's safety instructions. Let us know about children, pets or allergies so we can plan accordingly." },
        ],
      },
      {
        slug: "post-construction-cleaning",
        name: "Post-Construction Cleaning",
        summary: "Removal of construction dust, paint spots, cement residue and debris after building or renovation work.",
        description:
          "Construction and renovation leave fine dust in every corner, plus paint, plaster and cement marks on floors, glass and fittings. Our post-construction team removes all of it, carefully and safely, so your new or renovated property is ready to hand over or occupy.",
        included: [
          "Removal of light debris and packaging left after construction",
          "Fine dust removal from walls, ceilings, ledges, cabinets and fittings",
          "Paint, plaster and cement residue removal from floors, tiles and glass",
          "Window, glass and frame cleaning, including sticker and tape removal",
          "Floor machine scrubbing, vacuuming and mopping",
          "Washroom and kitchen detailing, ready for first use",
          "Final detail clean before handover",
        ],
        process: [
          { title: "Site assessment", text: "We check the stage of work, surface types and access, and agree a handover date." },
          { title: "Rough clean", text: "Debris and heavy dust are removed once the main construction work is finished." },
          { title: "Detail clean", text: "Every surface is cleaned, residue is removed and floors are scrubbed." },
          { title: "Handover clean", text: "A final touch-up clean leaves the property ready for occupation or inspection." },
        ],
        whoFor: ["Building contractors and developers", "New apartments and houses", "Office fit-outs and renovations", "Hotels and retail after refurbishment"],
        faqs: [
          { q: "Do you remove large construction waste?", a: "We remove light debris and packaging. Heavy construction waste should be removed by the contractor; we can advise on this during the site visit." },
          { q: "Will you damage new surfaces?", a: "No. We choose tools and products for each surface, test in hidden areas first and take care around new finishes." },
          { q: "Can you work to a handover deadline?", a: "Yes. Tell us your deadline and we will plan the team size to meet it." },
        ],
      },
    ],
  },
  {
    slug: "sofa-mattress",
    name: "Sofa and Mattress",
    group: "Home",
    icon: "sofa",
    tagline: "Fresh, hygienic furniture you can relax on",
    summary:
      "On-site deep cleaning of fabric and leather sofas and mattresses that lifts stains, dust mites and odours.",
    intro:
      "Sofas and mattresses collect dust, sweat, dust mites, food spills and odours that vacuuming cannot remove. Our technicians clean them at your home or office using professional extraction machines, so they come back fresh, hygienic and soft.",
    image: "/images/services/sofa-mattress.jpg",
    imageAlt: "Technician cleaning a fabric sofa with an extraction machine",
    services: [
      {
        slug: "sofa-cleaning",
        name: "Sofa Cleaning",
        summary: "Deep cleaning of fabric, leather and suede sofas, chairs and cushions at your home or office.",
        description:
          "We identify your sofa's fabric and choose the right cleaning method: hot-water extraction for most fabrics, low-moisture cleaning for delicate materials, and dedicated cleaning and conditioning for leather. Stains, body oils and odours are lifted from deep inside the fibres.",
        included: [
          "Fabric check and colour-fastness test",
          "Dry vacuuming of seats, backs, arms and crevices",
          "Pre-treatment of stains and heavily soiled areas",
          "Hot-water extraction or low-moisture cleaning, depending on fabric",
          "Leather cleaning and conditioning (for leather sofas)",
          "Deodorising and grooming of the fabric",
          "Advice on drying time and aftercare",
        ],
        process: [
          { title: "Inspect", text: "We check the fabric type, stains and condition, and test a hidden area." },
          { title: "Pre-treat", text: "Stains and soiled areas are pre-treated with suitable solutions." },
          { title: "Deep clean", text: "Dirt is flushed out and extracted with professional machines." },
          { title: "Dry and finish", text: "We remove excess moisture, groom the fabric and explain the drying time." },
        ],
        whoFor: ["Homes with children or pets", "Allergy sufferers", "Offices, lobbies and waiting rooms", "Hotels and guest houses"],
        faqs: [
          // SAMPLE - VERIFY
          { q: "How long does a sofa take to dry?", a: "Usually 4 to 8 hours, depending on fabric and ventilation. Leather sofas can be used almost immediately." },
          { q: "Can every stain be removed?", a: "Most stains are removed or greatly reduced. Some old or permanent stains (such as dye or bleach damage) may not come out fully; we will tell you honestly before we start." },
          { q: "How do I describe my sofa for a quote?", a: "Tell us the number of seats (for example a 5-seater L-shape), the fabric if known, and send a photo on WhatsApp for the fastest quote." },
        ],
      },
      {
        slug: "mattress-cleaning",
        name: "Mattress Cleaning",
        summary: "Hygienic mattress cleaning that removes dust mites, sweat stains, odours and allergens.",
        description:
          "A mattress collects skin flakes, sweat and dust mites every night. Our mattress cleaning combines high-powered vacuuming, stain treatment and extraction cleaning to make your mattress cleaner and fresher, helping you and your family sleep better.",
        included: [
          "High-suction vacuuming of both sides and edges",
          "Stain pre-treatment (sweat, urine, food and drink stains)",
          "Deep extraction cleaning of the sleeping surface",
          "Deodorising treatment",
          "Fast-dry finish with drying advice",
        ],
        process: [
          { title: "Inspect", text: "We check the mattress type, size and stains." },
          { title: "Vacuum", text: "A high-suction vacuum removes dust, skin flakes and dust mites." },
          { title: "Treat and clean", text: "Stains are pre-treated and the surface is deep cleaned and extracted." },
          { title: "Deodorise and dry", text: "We deodorise the mattress and remove as much moisture as possible for faster drying." },
        ],
        whoFor: ["Families and children's rooms", "Allergy and asthma sufferers", "Hotels, hostels and guest houses", "Hospitals, care homes and boarding schools"],
        faqs: [
          // SAMPLE - VERIFY
          { q: "When can I sleep on the mattress again?", a: "Usually the same evening. Drying normally takes 4 to 6 hours in a well-ventilated room." },
          { q: "Do you clean both sides?", a: "Yes. We vacuum both sides and deep clean the sleeping surface, and both sides on request." },
          // SAMPLE - VERIFY
          { q: "How often should a mattress be cleaned?", a: "We recommend every 6 to 12 months, or more often for allergy sufferers, children and pets." },
        ],
      },
    ],
  },
  {
    slug: "carpet-curtain",
    name: "Carpet and Curtain",
    group: "Home",
    icon: "carpet",
    tagline: "Brighter carpets and fresher curtains",
    summary:
      "Deep carpet shampooing and on-site curtain cleaning for homes, offices, hotels and places of worship.",
    intro:
      "Carpets and curtains trap dust, pollen, smoke and odours that make a room feel stale. Our carpet and curtain cleaning restores colour and freshness, extends the life of your soft furnishings and improves the air you breathe.",
    image: "/images/services/carpet-curtain.jpg",
    imageAlt: "Carpet being deep cleaned in a living room with curtains",
    services: [
      {
        slug: "carpet-cleaning",
        name: "Carpet Cleaning",
        summary: "Deep shampooing and extraction of wall-to-wall carpets, rugs and carpet tiles.",
        description:
          "We clean wall-to-wall carpets, carpet tiles and loose rugs using pre-treatment, agitation and hot-water extraction. This lifts ground-in dirt, stains and odours from the base of the pile and leaves carpets brighter, softer and cleaner.",
        included: [
          "Pre-vacuuming to remove loose dirt and grit",
          "Spot and traffic-lane pre-treatment",
          "Agitation to loosen ground-in soil",
          "Hot-water extraction or low-moisture cleaning",
          "Deodorising treatment",
          "Pile grooming for even drying and appearance",
        ],
        process: [
          { title: "Survey", text: "We measure the area, check the carpet type and note stains and high-traffic areas." },
          { title: "Pre-treat", text: "Stains and traffic lanes are pre-treated and agitated." },
          { title: "Extract", text: "Professional machines flush out and extract dirt and cleaning solution." },
          { title: "Groom and dry", text: "The pile is groomed and we use air movers where needed for faster drying." },
        ],
        whoFor: ["Offices with carpet tiles", "Hotels and banquet halls", "Homes with rugs and fitted carpets", "Places of worship and auditoriums"],
        faqs: [
          { q: "How is carpet cleaning priced?", a: "Fitted carpets are priced by area (square feet) and rugs by size. Send us the approximate size or a photo for a quote." },
          // SAMPLE - VERIFY
          { q: "How long until we can walk on the carpet?", a: "Light foot traffic is fine after a few hours. Full drying usually takes 4 to 8 hours." },
          { q: "Can you clean offices overnight?", a: "Yes. We often clean office carpets after hours or on weekends so the area is dry by the next working day." },
        ],
      },
      {
        slug: "curtain-cleaning",
        name: "Curtain Cleaning",
        summary: "On-site steam and extraction cleaning of curtains and drapes, without taking them down.",
        description:
          "Taking curtains down for washing is time-consuming and risks shrinkage. We clean most curtains and drapes while they are still hanging, using steam and low-moisture extraction, removing dust, allergens and odours without damaging the fabric.",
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
        whoFor: ["Homes and apartments", "Hotels and function halls", "Offices and boardrooms", "Hospitals and clinics"],
        faqs: [
          { q: "Do you need to take the curtains down?", a: "No, most curtains are cleaned while hanging. Very delicate or heavily soiled fabrics may need special handling, which we will discuss with you." },
          { q: "Will my curtains shrink?", a: "On-site cleaning uses controlled moisture and does not soak the fabric, which greatly reduces the risk of shrinkage." },
          { q: "How do I describe curtains for a quote?", a: "Tell us the number of panels and their approximate height and width, or send photos on WhatsApp." },
        ],
      },
    ],
  },
  {
    slug: "car-seat-upholstery",
    name: "Car-Seat Upholstery",
    group: "Home",
    icon: "car",
    tagline: "A clean, fresh interior for every drive",
    summary:
      "Deep cleaning of fabric and leather car seats, carpets and interior upholstery at your home or office.",
    intro:
      "Car interiors face food spills, sweat, dust and humidity every day. Our upholstery technicians clean your car seats and interior fabrics on-site, removing stains and odours and leaving a fresh, hygienic cabin.",
    image: "/images/services/car-seat-upholstery.jpg",
    imageAlt: "Clean car seats after upholstery cleaning",
    services: [
      {
        slug: "car-seat-cleaning",
        name: "Car Seat Cleaning",
        summary: "On-site deep cleaning of fabric and leather car seats, floor carpets and interior upholstery.",
        description:
          "We clean fabric car seats with extraction cleaning and leather seats with dedicated leather cleaners and conditioners. Floor carpets, mats and door panels can be added, so your car interior looks and smells fresh again.",
        included: [
          "Thorough interior vacuuming of seats, crevices and floor",
          "Stain pre-treatment on seats and carpets",
          "Extraction cleaning of fabric seats",
          "Leather seat cleaning and conditioning",
          "Floor carpet and mat cleaning",
          "Door panel and roof-lining spot cleaning (on request)",
          "Interior deodorising",
        ],
        process: [
          { title: "Inspect", text: "We check the seat material, stains and overall condition." },
          { title: "Vacuum", text: "Seats, crevices and carpets are vacuumed thoroughly." },
          { title: "Deep clean", text: "Fabric is extraction cleaned and leather is cleaned and conditioned." },
          { title: "Dry and deodorise", text: "Excess moisture is removed and the cabin is deodorised. We advise on drying time." },
        ],
        whoFor: ["Private car owners", "Families with children", "Taxi and ride-hailing drivers", "Company vehicle fleets and vans"],
        faqs: [
          { q: "Can you come to my home or office?", a: "Yes. We clean on-site at your home or office. We need a safe, shaded parking space and access to a power point." },
          // SAMPLE - VERIFY
          { q: "How long does it take?", a: "A standard 5-seater car takes about 2 to 3 hours. Larger vehicles and vans take longer." },
          { q: "When can I drive the car again?", a: "Leather seats can be used immediately. Fabric seats need a few hours to dry; keeping windows slightly open helps." },
        ],
      },
    ],
  },
];

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({ ...service, category })),
);

export const serviceGroups: ServiceGroup[] = ["Corporate", "Home"];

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
