import type { Metadata } from "next";
import { galleryFilters, galleryItems } from "@/content/gallery";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Before and After Gallery",
  description: "See before-and-after results of our sofa, carpet, office and mattress cleaning. Drag the slider to compare.",
  alternates: { canonical: "/gallery" },
  openGraph: { title: "Before and After Gallery | Inter Clean Services", url: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Before and after gallery"
        description="Drag the handle (or use the arrow keys) to compare each space before and after cleaning."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="section">
        <div className="container-site">
          <GalleryGrid items={galleryItems} filters={galleryFilters} />
        </div>
      </section>
      <CtaBand title="Want results like these?" />
    </>
  );
}
