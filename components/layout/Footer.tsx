import Link from "next/link";
import { serviceCategories, serviceHref } from "@/content/services";
import { isPlaceholder, mailHref, mapsHref, site, telHref } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-[#DCE7EF]">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {/* The logo artwork is navy and green, so it sits on a white card. */}
          <span className="inline-block rounded-2xl bg-white px-5 py-4">
            <Logo className="h-auto w-44" sizes="176px" />
          </span>
          <p className="mt-5 max-w-sm leading-relaxed">
            {site.legalName} provides non-janitorial specialist cleaning for corporate clients across Sri Lanka: carpet
            floors, sofas, curtains and blinds.
          </p>
          <SocialLinks className="mt-6" variant="dark" />
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-heading text-base font-semibold text-white">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {serviceCategories.map((c) => (
              <li key={c.slug}>
                <Link href={serviceHref(c.slug)} className="hover:text-aqua-300 hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-semibold text-aqua-300 hover:underline">
                All services
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-heading text-base font-semibold text-white">Company</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:block md:space-y-2.5">
            {[
              ["About Us", "/about"],
              ["Blog", "/blog"],
              ["Before & After", "/gallery"],
              ["Contact Us", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-aqua-300 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-heading text-base font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3.5">
            <li>
              <a href={telHref} className="flex items-start gap-3 hover:text-aqua-300">
                <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-aqua-300" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailHref} className="flex items-start gap-3 hover:text-aqua-300">
                <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-aqua-300" />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="map-pin" className="mt-0.5 size-5 shrink-0 text-aqua-300" />
              <span>
                {isPlaceholder(site.address.full) ? (
                  <span className="italic">{site.address.full}</span>
                ) : (
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-aqua-300 hover:underline"
                    aria-label={`${site.address.full} (opens in Google Maps)`}
                  >
                    {site.address.full}
                  </a>
                )}
                <br />
                {site.serviceArea}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-aqua-300" />
              <span>
                {site.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-center gap-2 py-6 text-center text-sm lg:flex-row lg:gap-6">
          <p>
            &copy; {year} {site.legalName.replace(/\.$/, "")}. <br className="sm:hidden" />
            All rights reserved.
          </p>
          <p>
            <Link href="/privacy-policy" className="hover:text-aqua-300 hover:underline">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="px-2">
              ·
            </span>
            <Link href="/terms-of-service" className="hover:text-aqua-300 hover:underline">
              Terms of Service
            </Link>
          </p>
          <p>
            Powered by{" "}
            <a
              href="https://tenxcreative.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-aqua-300 hover:underline"
            >
              10X Creative
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
