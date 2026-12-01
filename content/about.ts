/**
 * About Us content.
 *
 * IMPORTANT: this is SAMPLE content written for a mid-sized cleaning company.
 * Every invented fact is marked "SAMPLE - VERIFY" and listed in the README.
 * Confirm or correct each one before launch. No testimonials or client names
 * are included on purpose - only add real ones with the client's permission.
 */

// Company history confirmed by the client: in operation for over 4 decades,
// registered as a sole proprietorship in 2006, now becoming a limited liability
// company under new ownership.
export const story = {
  heading: "Over four decades of cleaning, a new chapter ahead",
  paragraphs: [
    "Inter Clean Services has been helping Sri Lankan organisations keep their premises clean and healthy for over four decades. Registered as a sole proprietorship in 2006, the business is now becoming a limited liability company under new ownership, led by our CEO, Jothiyraj Muthalisamy.",
    // SAMPLE - VERIFY: investment claims (equipment, training, checklists)
    "The new team kept what customers valued most - reliable people and honest work - and invested in what comes next: modern cleaning equipment, structured staff training, written quality checklists and faster communication. Today we focus on non-janitorial specialist cleaning for corporate clients island-wide - carpet floors first, plus sofas, curtains and blinds - with the same promise: Deep Clean. Fresh Living.",
    // SAMPLE - VERIFY: growth and investment claims
    "As we grow, we are building long-term carpet-care partnerships with offices, banks, hotels, schools, hospitals and showrooms, giving every client the same care and attention.",
  ],
};

export const mission =
  "To deliver exceptional non-janitorial carpet, sofa, curtain and blind cleaning services to corporate clients nationwide, using internationally certified chemicals, machinery, and equipment. Guided by more than four decades of experience, we are committed to the highest standards of quality, integrity, and service, building lasting relationships founded on trust.";

export const vision =
  "To be Sri Lanka's most trusted partner in professional cleaning, setting the standard for quality and reliability across every corporate space we serve.";

export const values = [
  { title: "Integrity", text: "Honest advice, transparent pricing and respect for your property and privacy." },
  { title: "Quality", text: "Written checklists, supervisor inspections and continuous training on every job." },
  { title: "Reliability", text: "We arrive on time, keep our promises and stay in touch from enquiry to completion." },
  { title: "Safety", text: "Correct use of chemicals and equipment, with protective gear for every team member." },
  { title: "Care", text: "We treat each space as if it were our own, and our people as our greatest strength." },
];

// "40+ years" is confirmed by the client; the other numbers are SAMPLE - VERIFY
// Each label is [line 1, line 2]: on mobile it always shows on exactly these two
// lines (so the numbers line up); on wider screens it reads as one sentence.
export const stats: { value: string; label: [string, string] }[] = [
  { value: "40+", label: ["Years", "in operation"] },
  { value: "60+", label: ["Trained", "cleaning staff"] }, // SAMPLE - VERIFY
  { value: "500+", label: ["Corporate", "sites served"] }, // SAMPLE - VERIFY
  { value: "25", label: ["Districts covered", "island-wide"] }, // SAMPLE - VERIFY (Sri Lanka has 25 districts; confirm full coverage)
];

export const experience = [
  // SAMPLE - VERIFY: confirm the types of sites the team has actually cleaned
  "Deep extraction cleaning of fitted carpets and carpet tiles in offices, banks and hotels",
  "Scheduled carpet maintenance programmes for high-traffic corporate floors",
  "On-site cleaning of reception, lobby and boardroom sofas",
  "On-site curtain and blind cleaning for offices, hotels and function halls",
];

// SAMPLE - VERIFY: confirm the equipment the company actually owns
export const equipment = [
  { name: "Hot-water extraction machines", text: "For deep cleaning of commercial carpets and fabric sofas." },
  { name: "Low-moisture carpet machines", text: "For fast-drying interim cleaning of busy office carpets." },
  { name: "HEPA-filter vacuum cleaners", text: "Capture fine dust and allergens instead of blowing them back into the room." },
  { name: "Steam cleaners", text: "For on-site cleaning of hanging curtains and fabric blinds." },
  { name: "Air movers", text: "Speed up drying after carpet and sofa cleaning." },
  { name: "Professional spotting kits", text: "Targeted solutions for coffee, ink, oil and other common office stains." },
];

// PLACEHOLDER - replace with real certificates and logos (SAMPLE - VERIFY)
export const certifications = [
  { name: "[CERTIFICATE 1 - e.g. company registration]", note: "Placeholder - add real certificate logo" },
  { name: "[CERTIFICATE 2 - e.g. quality management]", note: "Placeholder - add real certificate logo" },
  { name: "[CERTIFICATE 3 - e.g. staff safety training]", note: "Placeholder - add real certificate logo" },
];

export const storyImage = {
  src: "/images/about/about_1.jpg",
  alt: "Inter Clean Services cleaning machines and supply trolley in a corporate office lobby",
};

export const equipmentImage = {
  src: "/images/about/about_2.jpg",
  alt: "Spotless corporate office reception after cleaning by Inter Clean Services",
};
