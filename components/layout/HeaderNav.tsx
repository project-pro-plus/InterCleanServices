"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export interface NavCategory {
  name: string;
  /** The core service: middle column on desktop, first in the mobile menu. */
  featured?: boolean;
  href: string;
  services: { name: string; href: string }[];
}

interface Props {
  nav: { label: string; href: string }[];
  categories: NavCategory[];
  phoneDisplay: string;
  telHref: string;
}

// "Has the page been scrolled?" read straight from the browser (false on the server).
const SCROLL_THRESHOLD = 8;
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getScrolledOnServer = () => false;

export function HeaderNav({ nav, categories, phoneDisplay, telHref }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAt = useRef(0);
  const dropdownId = useId();
  const mobileMenuId = useId();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolled,
    getScrolledOnServer,
  );
  // After scrolling, the bar floats with a small gap and rounded corners (not while the mobile menu is open).
  const floating = scrolled && !menuOpen;

  // Mobile menu lists the core service (carpet) first.
  const mobileCategories = [...categories.filter((c) => c.featured), ...categories.filter((c) => !c.featured)];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, []);

  // Close menus when any link inside them is followed
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) closeAll();
  };

  // Escape key + click outside for the desktop dropdown
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      )
        setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!servicesOpen) hoverOpenedAt.current = Date.now();
    setServicesOpen(true);
  };
  // A mouse click right after hovering would otherwise close the menu the hover just opened.
  const toggleDropdown = () => {
    if (Date.now() - hoverOpenedAt.current < 800) {
      hoverOpenedAt.current = 0;
      setServicesOpen(true);
      return;
    }
    setServicesOpen((v) => !v);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  // The <header> keeps a fixed height, so the page never jumps when the bar starts
  // floating; only its padding (the gap around the bar) changes. The blur sits on the
  // inner bar, never on <header>: on <header> it would trap the fixed mobile menu.
  return (
    <header
      className={`sticky top-0 z-50 h-18 transition-[padding] duration-300 motion-reduce:transition-none lg:h-20 ${
        floating ? "px-2 pt-2 sm:px-4 lg:px-6" : ""
      }`}
    >
      <div
        className={`h-full border-line transition-[border-radius,box-shadow,background-color] duration-300 motion-reduce:transition-none ${
          floating
            ? "rounded-[14px] border bg-white/90 shadow-lift backdrop-blur-md"
            : "border-b bg-white"
        }`}
      >
        <div className="container-site flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 rounded-lg"
            aria-label="Inter Clean Services - home"
          >
            <Logo priority className="h-14 w-auto lg:h-16" sizes="(min-width: 1024px) 89px, 78px" />
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main"
            className="hidden lg:block"
            onClick={closeOnLink}
          >
            <ul className="flex items-center gap-1">
              {nav.map((item) =>
                item.href === "/services" ? (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={`rounded-l-lg py-2 pr-1 pl-3 font-medium transition-colors hover:text-aqua-700 ${isActive(item.href) ? "text-aqua-700" : "text-navy"}`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="rounded-r-lg p-2 text-navy hover:text-aqua-700"
                        aria-expanded={servicesOpen}
                        aria-controls={dropdownId}
                        aria-label="Show all services"
                        onClick={toggleDropdown}
                      >
                        <Icon
                          name="chevron-down"
                          className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                    <div
                      id={dropdownId}
                      hidden={!servicesOpen}
                      className="absolute top-full left-1/2 w-[min(48rem,calc(100vw-2rem))] -translate-x-1/2 pt-3"
                    >
                      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-4 shadow-lift">
                        {categories.map((cat) => (
                          // The whole card opens the category (stretched link); sub-services sit above it and open their own section.
                          <div
                            key={cat.href}
                            className="group/cat relative cursor-pointer rounded-xl p-3 hover:bg-light"
                          >
                            <Link
                              href={cat.href}
                              className="mb-2 block font-heading text-[0.95rem] leading-snug font-semibold text-navy group-hover/cat:text-aqua-700 after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none focus-visible:after:[outline:3px_solid_var(--color-aqua-700)] focus-visible:after:[outline-offset:-3px]"
                            >
                              {cat.name}
                            </Link>
                            <ul className="space-y-1">
                              {cat.services.map((s) => (
                                <li key={s.href}>
                                  <Link
                                    href={s.href}
                                    className="relative z-10 block py-0.5 text-sm text-muted hover:text-navy hover:underline"
                                  >
                                    {s.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`rounded-lg px-3 py-2 font-medium transition-colors hover:text-aqua-700 ${isActive(item.href) ? "text-aqua-700" : "text-navy"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact#quote"
              className="btn-primary hidden sm:inline-flex"
            >
              Get a Free Quote
            </Link>
            {/* Mobile tap-to-call */}
            <a
              href={telHref}
              className="inline-flex size-11 items-center justify-center rounded-full bg-navy text-white lg:hidden"
              aria-label={`Call ${phoneDisplay}`}
            >
              <Icon name="phone" className="size-5" />
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={mobileMenuId}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id={mobileMenuId}
        hidden={!menuOpen}
        className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav
          aria-label="Mobile"
          className="container-site py-4"
          onClick={closeOnLink}
        >
          <ul className="divide-y divide-line">
            {nav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} className="py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className="block py-3 text-lg font-semibold text-navy"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="inline-flex size-11 items-center justify-center rounded-full text-navy"
                      aria-expanded={mobileServicesOpen}
                      aria-label="Show all services"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                    >
                      <Icon
                        name="chevron-down"
                        className={`size-5 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                  <div hidden={!mobileServicesOpen} className="space-y-4 pb-4">
                    {mobileCategories.map((cat) => (
                      <div key={cat.href} className="relative rounded-xl bg-light p-4">
                        <Link
                          href={cat.href}
                          className="block font-heading font-semibold text-navy after:absolute after:inset-0 after:rounded-xl after:content-['']"
                        >
                          {cat.name}
                        </Link>
                        <ul className="mt-1">
                          {cat.services.map((s) => (
                            <li key={s.href}>
                              <Link
                                href={s.href}
                                className="relative z-10 block py-2 text-body"
                              >
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block py-4 text-lg font-semibold ${isActive(item.href) ? "text-aqua-700" : "text-navy"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/contact#quote" className="btn-primary w-full">
              Get a Free Quote
            </Link>
            <a href={telHref} className="btn-outline w-full">
              <Icon name="phone" /> Call {phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
