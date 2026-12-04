import Image from "next/image";
import { site } from "@/content/site";

/**
 * Company logo exactly as supplied by the client (/public/brand/logo-full.png:
 * mark, name and tagline on a transparent background). The artwork is navy
 * and green, so place it on a white or light surface. Set the size with
 * `className`; the other side follows the 1200x868 artwork. Pass `sizes` as
 * the displayed width so browsers download a small copy, not the full artwork.
 * The favicon (app/icon.png, app/apple-icon.png) uses the house mark alone.
 */
export function Logo({
  className = "h-auto w-48",
  sizes = "192px",
  priority = false,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo-full.png"
      alt={`${site.name} logo`}
      width={1200}
      height={868}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
