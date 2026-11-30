"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { whatsappHref } from "@/shared/whatsapp";

/**
 * Floating WhatsApp button shown on every public page. On a service category
 * page the pre-filled message also names that service.
 */
export function WhatsAppButton({ serviceNames }: { serviceNames: Record<string, string> }) {
  const pathname = usePathname() ?? "/";
  const match = pathname.match(/^\/services\/([^/]+)/);
  const serviceName = match ? serviceNames[match[1]] : undefined;
  const href = whatsappHref(serviceName ? `${serviceName} cleaning` : undefined);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-ink shadow-lift transition-transform motion-safe:hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden pr-1 font-semibold sm:inline">WhatsApp us</span>
    </a>
  );
}
