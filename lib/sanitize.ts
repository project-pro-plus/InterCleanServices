import "server-only";
import sanitizeHtml from "sanitize-html";

/**
 * Server-side allow-list sanitiser for blog HTML. Anything not listed here
 * (scripts, iframes, event handlers, inline styles, javascript: URLs...) is removed.
 */
const options: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s",
    "ul", "ol", "li", "blockquote", "a", "hr", "code", "pre",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesAppliedToAttributes: ["href"],
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  transformTags: {
    h1: "h2",
    b: "strong",
    i: "em",
    a: (_tagName, attribs): sanitizeHtml.Tag => {
      const href = attribs.href ?? "";
      // Links without a usable href become plain text (span is not allowed, so only its text is kept)
      if (!href) return { tagName: "span", attribs: {} };
      const external = /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?ics\.lk/i.test(href);
      const attrs: sanitizeHtml.Attributes = external ? { href, target: "_blank", rel: "noopener noreferrer nofollow" } : { href };
      return { tagName: "a", attribs: attrs };
    },
  },
};

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, options).trim();
}

/** Plain text version (for word counts / meta descriptions). */
export function htmlToText(html: string): string {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
}
