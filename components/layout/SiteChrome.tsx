import { serviceCategories } from "@/content/services";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

/** Header + footer + floating WhatsApp button shared by every public page. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const serviceNames = Object.fromEntries(serviceCategories.map((c) => [c.slug, c.name]));
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppButton serviceNames={serviceNames} />
    </>
  );
}
