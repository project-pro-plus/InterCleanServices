import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/shared/schema";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={localBusinessSchema()} />
      <SiteChrome>{children}</SiteChrome>
    </div>
  );
}
