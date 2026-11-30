/**
 * Before/after gallery. To replace an image pair, put the two image files in
 * /public/images/gallery and update the paths below. Keep both images in a pair
 * the same size and framing (recommended 1200 x 900).
 */

export const galleryFilters = ["All", "Sofa", "Carpet", "Office", "Mattress"] as const;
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

// Real before/after photos of Inter Clean jobs.
export const galleryItems: GalleryItem[] = [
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
    id: "sofa-l-shape",
    title: "L-shaped family sofa",
    category: "Sofa",
    before: "/images/gallery/sofa-2-before.jpg",
    after: "/images/gallery/sofa-2-after.jpg",
    beforeAlt: "L-shaped sofa with dull, soiled fabric before cleaning",
    afterAlt: "L-shaped sofa with refreshed fabric after cleaning",
  },
  {
    id: "carpet-living-room",
    title: "Living-room rug",
    category: "Carpet",
    before: "/images/gallery/carpet-1-before.jpg",
    after: "/images/gallery/carpet-1-after.jpg",
    beforeAlt: "Rug with traffic marks and spills before cleaning",
    afterAlt: "Rug with restored colour after deep cleaning",
  },
  {
    id: "carpet-office-tiles",
    title: "Office carpet tiles",
    category: "Carpet",
    before: "/images/gallery/carpet-2-before.jpg",
    after: "/images/gallery/carpet-2-after.jpg",
    beforeAlt: "Office carpet tiles with stains before cleaning",
    afterAlt: "Office carpet tiles evenly clean after extraction cleaning",
  },
  {
    id: "office-workstations",
    title: "Open-plan office",
    category: "Office",
    before: "/images/gallery/office-1-before.jpg",
    after: "/images/gallery/office-1-after.jpg",
    beforeAlt: "Dusty office workstation area before cleaning",
    afterAlt: "Clean, tidy office workstation area after cleaning",
  },
  {
    id: "mattress-queen",
    title: "Queen-size mattress",
    category: "Mattress",
    before: "/images/gallery/mattress-1-before.jpg",
    after: "/images/gallery/mattress-1-after.jpg",
    beforeAlt: "Mattress with sweat stains before cleaning",
    afterAlt: "The same mattress fresh and stain-free after cleaning",
  },
];
