import { site } from "@/content/site";

const BASE_MESSAGE = "Hi Inter-Clean Services, I'd like a quote for…";

/** Builds a wa.me link with a URL-encoded, pre-filled message. */
export function whatsappHref(serviceName?: string): string {
  const message = serviceName ? `${BASE_MESSAGE} ${serviceName}` : BASE_MESSAGE;
  // encodeURIComponent leaves ' unencoded; encode it too so the link is fully URL-encoded.
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message).replace(/'/g, "%27")}`;
}
