/** Maximum number of words allowed in a blog post excerpt (the card / meta description). */
export const EXCERPT_MAX_WORDS = 10;

export const countWords = (v: string) => v.trim().split(/\s+/).filter(Boolean).length;
