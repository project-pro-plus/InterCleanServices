import { PageHero } from "./PageHero";

/** Shared layout for the Privacy Policy and Terms of Service pages. */
export function LegalLayout({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} description={`Last updated: ${updated}`} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container-site max-w-3xl">
          <div className="prose-ics">{children}</div>
        </div>
      </section>
    </>
  );
}
