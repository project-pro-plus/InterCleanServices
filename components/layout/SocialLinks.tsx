import { isPlaceholder, site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

const items = [
  { key: "facebook", label: "Facebook", href: site.social.facebook },
  { key: "instagram", label: "Instagram", href: site.social.instagram },
  { key: "tiktok", label: "TikTok", href: site.social.tiktok },
] as const;

/**
 * Social icons. Only profiles with a real URL in content/site.ts are shown;
 * while every URL is still a [PLACEHOLDER] nothing is rendered.
 */
export function SocialLinks({ className = "", variant = "light" }: { className?: string; variant?: "light" | "dark" }) {
  const links = items.filter((item) => !isPlaceholder(item.href));
  if (links.length === 0) return null;

  const base =
    variant === "dark"
      ? "bg-white/10 text-white hover:bg-aqua hover:text-ink"
      : "bg-light text-navy hover:bg-navy hover:text-white";
  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map((item) => (
        <li key={item.key}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${item.label}`}
            className={`inline-flex size-11 items-center justify-center rounded-full transition-colors ${base}`}
          >
            <Icon name={item.key} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
