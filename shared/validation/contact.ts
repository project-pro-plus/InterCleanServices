import { z } from "zod";

import { serviceSlugs } from "@/content/services";
import { todayInColombo } from "@/shared/dates";

// No eval/new Function in the browser: keeps Zod compatible with our Content Security Policy.
z.config({ jitless: true });

/**
 * Contact / quote form schema - shared by the browser (instant feedback) and
 * the server (authoritative check). Single-line fields reject line breaks,
 * which also blocks e-mail header injection.
 */
const singleLine = (label: string, min: number, max: number) =>
  z
    .string({ error: `Please enter your ${label}.` })
    .trim()
    .min(1, `Please enter your ${label}.`)
    .min(min, `${capitalise(label)} must be at least ${min} characters.`)
    .max(max, `${capitalise(label)} must be ${max} characters or fewer.`)
    .regex(/^[^\r\n<>]*$/, `${capitalise(label)} contains characters that are not allowed.`);

const optionalSingleLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${capitalise(label)} must be ${max} characters or fewer.`)
    .regex(/^[^\r\n<>]*$/, `${capitalise(label)} contains characters that are not allowed.`)
    .optional()
    .or(z.literal(""));

function capitalise(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const contactSchema = z.object({
  name: singleLine("name", 2, 100),
  phone: z
    .string({ error: "Please enter your phone or WhatsApp number." })
    .trim()
    .min(1, "Please enter your phone or WhatsApp number.")
    .max(25, "Phone number is too long.")
    .regex(/^\+?[0-9\s\-()]{9,25}$/, "Please enter a valid phone number, e.g. 077 123 4567 or +94 77 123 4567.")
    .refine((v) => v.replace(/\D/g, "").length >= 9 && v.replace(/\D/g, "").length <= 15, {
      message: "Please enter a valid phone number, e.g. 077 123 4567 or +94 77 123 4567.",
    }),
  email: z
    .string({ error: "Please enter your email address." })
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  company: singleLine("company or organisation", 2, 120),
  area: singleLine("area or city", 2, 100),
  service: z.enum(serviceSlugs, { error: "Please choose a service." }),
  quantity: optionalSingleLine("quantity or size", 120),
  preferredDate: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), { message: "Please choose a valid date." })
    .refine((v) => !v || v >= todayInColombo(), { message: "Please choose today or a future date." })
    .refine(
      (v) => {
        if (!v) return true;
        const max = new Date();
        max.setFullYear(max.getFullYear() + 1);
        return v <= todayInColombo(max);
      },
      { message: "Please choose a date within the next 12 months." },
    ),
  message: z.string().trim().max(2000, "Message must be 2000 characters or fewer.").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export const contactFields: ContactField[] = [
  "name", "phone", "email", "company", "area", "service", "quantity", "preferredDate", "message",
];

/** Extracts only the known string fields from FormData (ignores everything else). */
export function contactFormDataToObject(formData: FormData): Record<ContactField, string> {
  const out = {} as Record<ContactField, string>;
  for (const key of contactFields) {
    const value = formData.get(key);
    out[key] = typeof value === "string" ? value : "";
  }
  return out;
}

export function fieldErrorsFrom(error: z.ZodError): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};
