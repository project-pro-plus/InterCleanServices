/**
 * Before/after gallery. To replace an image pair, put the two image files in
 * /public/images/gallery and update the paths below. Keep both images in a pair
 * the same size and framing (recommended 1200 x 900).
 */

export const galleryFilters = ["All", "Carpet", "Sofa"] as const;
export type GalleryCategory = Exclude<(typeof galleryFilters)[number], "All">;

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  location?: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}

// Real before/after photos of Inter-Clean jobs. The first two are also shown on the home page.
export const galleryItems: GalleryItem[] = [
  {
    id: "carpet-office-walkway",
    title: "Office carpet, heavily stained walkway",
    category: "Carpet",
    before: "/images/gallery/carpet-3-before.webp",
    after: "/images/gallery/carpet-3-after.webp",
    beforeAlt: "Office carpet walkway with dark traffic marks and large stains before cleaning",
    afterAlt: "The same office carpet walkway clean and even after deep cleaning",
  },
  {
    id: "carpet-office-tiles",
    title: "Office carpet, workstation area",
    category: "Carpet",
    before: "/images/gallery/carpet-2-before.jpg",
    after: "/images/gallery/carpet-2-after.jpg",
    beforeAlt: "Stained office carpet between workstations before cleaning",
    afterAlt: "The same office carpet evenly clean after extraction cleaning",
  },
  {
    id: "sofa-fabric-3-seater",
    title: "Fabric 3-seater sofa",
    category: "Sofa",
    before: "/images/gallery/sofa-1-before.jpg",
    after: "/images/gallery/sofa-1-after.jpg",
    beforeAlt: "Fabric sofa with dark stains before cleaning",
    afterAlt: "The same fabric sofa clean and bright after cleaning",
  },
  {
    id: "carpet-office-desk-stains",
    title: "Office carpet, coffee and ink stains",
    category: "Carpet",
    before: "/images/gallery/carpet-1-before.webp",
    after: "/images/gallery/carpet-1-after.webp",
    beforeAlt: "Blue office carpet beside a desk with coffee, ink and water-ring stains before cleaning",
    afterAlt: "The same blue office carpet stain-free and even after cleaning",
  },
];
