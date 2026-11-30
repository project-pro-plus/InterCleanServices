import { serviceCategories, serviceHref } from "@/content/services";
import { mainNav, site, telHref, mailHref } from "@/content/site";
import { HeaderNav, type NavCategory } from "./HeaderNav";
import { Icon } from "@/components/ui/Icon";

/** Server wrapper: passes only the slim navigation data to the client part. */
export function Header() {
  const categories: NavCategory[] = serviceCategories.map((c) => ({
    name: c.name,
    group: c.group,
    href: serviceHref(c.slug),
    services: c.services.map((s) => ({ name: s.name, href: serviceHref(c.slug, s.slug) })),
  }));

  return (
    <>
      <div className="hidden bg-navy text-sm text-white lg:block">
        <div className="container-site flex h-10 items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <Icon name="map-pin" className="size-4 text-aqua-300" />
            Serving {site.serviceArea}
          </p>
          <div className="flex items-center gap-6">
            <a href={telHref} className="flex items-center gap-2 hover:text-aqua-300">
              <Icon name="phone" className="size-4 text-aqua-300" />
              {site.phoneDisplay}
            </a>
            <a href={mailHref} className="flex items-center gap-2 hover:text-aqua-300">
              <Icon name="mail" className="size-4 text-aqua-300" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
      <HeaderNav nav={[...mainNav]} categories={categories} phoneDisplay={site.phoneDisplay} telHref={telHref} />
    </>
  );
}
