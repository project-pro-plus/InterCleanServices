import { z } from "zod";
import { blogCategories } from "@/content/blog";
import { blogImagePaths } from "@/content/blog-images.generated";
import { SLUG_RE } from "@/shared/slug";
import { isUploadedImage } from "@/shared/images";
import { EXCERPT_MAX_WORDS, countWords } from "@/shared/words";

// No eval/new Function in the browser: keeps Zod compatible with our Content Security Policy.
z.config({ jitless: true });

const line = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .regex(/^[^\r\n<>]*$/, `${label} contains characters that are not allowed.`);

export const postSchema = z.object({
  id: z
    .string()
    .regex(/^[a-f0-9]{24}$/)
    .optional()
    .or(z.literal("")),
  title: line(160, "Title").min(3, "Title must be at least 3 characters."),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Slug must be at least 3 characters.")
    .max(120, "Slug must be 120 characters or fewer.")
    .regex(SLUG_RE, "Use lowercase letters, numbers and single dashes only (e.g. sofa-care-tips)."),
  excerpt: z
    .string()
    .trim()
    .min(1, "Please write a short excerpt.")
    .max(320, "Excerpt must be 320 characters or fewer.")
    .regex(/^[^<>]*$/, "Excerpt cannot contain < or >.")
    .refine((v) => countWords(v) <= EXCERPT_MAX_WORDS, `Excerpt must be ${EXCERPT_MAX_WORDS} words or fewer.`),
  content: z.string().max(200_000, "Content is too long.").optional().default(""),
  category: z.enum(blogCategories, { error: "Please choose a category." }),
  status: z.enum(["draft", "published"], { error: "Please choose a status." }),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Please choose a valid publish date and time."),
  seoTitle: line(70, "SEO title").optional().or(z.literal("")),
  seoDescription: line(170, "SEO description").optional().or(z.literal("")),
  featuredImage: z
    .string()
    .max(200)
    .refine((v) => blogImagePaths.includes(v) || isUploadedImage(v), { message: "Please choose or upload a featured image." }),
});

export type PostInput = z.infer<typeof postSchema>;
export type PostField = keyof PostInput;
export const postFields: PostField[] = [
  "id", "title", "slug", "excerpt", "content", "category", "status", "publishedAt", "seoTitle", "seoDescription", "featuredImage",
];

export const newPasswordSchema = z
  .object({
    currentPassword: z.string().max(200).optional(),
    newPassword: z
      .string()
      .min(12, "Use at least 12 characters.")
      .max(128, "Use 128 characters or fewer.")
      .refine((v) => /[A-Za-z]/.test(v) && /[0-9]/.test(v), { message: "Use both letters and numbers." }),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, { path: ["confirmPassword"], message: "The two new passwords do not match." });

export type FormState<F extends string = string> = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<F, string>>;
};
