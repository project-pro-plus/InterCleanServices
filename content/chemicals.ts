/**
 * "What we are" statement and the certified-chemicals message, both supplied
 * by the client. The positioning lines are used on the home page and the About Us page;
 * the certified-chemicals section is on the home page only.
 */

/** Who we are, in three short phrases. */
export const positioning = [
  "Professional Carpet & Upholstery Cleaning",
  "Deep Cleaning",
  "Trusted for Over Four Decades",
] as const;

export const certifiedChemicals = {
  eyebrow: "Internationally certified chemicals",
  title: "Why certified chemicals matter",
  /** Background photo, shown under a navy overlay. */
  image: "/images/blog/carpet-deep-cleaning.webp",
  intro:
    "We use internationally certified cleaning chemicals on every job. It protects your carpets and upholstery, the air inside your building and the people who work in it.",
  benefits: [
    {
      title: "Fabric safety",
      icon: "carpet",
    },
    {
      title: "Indoor air quality",
      icon: "wind",
    },
    {
      title: "Staff health",
      icon: "heart",
    },
    {
      title: "Warranty protection",
      icon: "shield",
    },
    {
      title: "Longer carpet life",
      icon: "clock",
    },
  ],
} as const;
