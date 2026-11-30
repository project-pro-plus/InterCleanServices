import "server-only";
import { z } from "zod";

/**
 * Server-side environment access. Every secret is read here and nowhere else.
 * Values are validated lazily (on first use) so that pages which do not need a
 * given secret can still build. Error messages name the variable but never
 * include its value.
 */


const dbSchema = z.object({
  MONGODB_URI: z.string().min(1).refine((v) => v.startsWith("mongodb://") || v.startsWith("mongodb+srv://"), {
    message: "must start with mongodb:// or mongodb+srv://",
  }),
});

const authSchema = z.object({
  SESSION_SECRET: z.string().min(32, "must be at least 32 characters"),
  ADMIN_USERNAME: z.string().min(3),
  ADMIN_PASSWORD: z.string().min(8),
  ADMIN_RECOVERY_EMAIL: z.email(),
});


const mailSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_USER: z.string().min(1),
  SMTP_APP_PASSWORD: z.string().min(1),
  MAIL_TO: z.email(),
});

function parse<T extends z.ZodTypeAny>(schema: T, group: string): z.infer<T> {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    const fields = result.error.issues.map((i) => `${i.path.join(".")} (${i.message})`).join(", ");
    throw new Error(`[env] Missing or invalid ${group} settings: ${fields}`);
  }
  return result.data;
}

export function dbEnv() {
  return parse(dbSchema, "database");
}

export function authEnv() {
  return parse(authSchema, "admin/auth");
}

export function mailEnv() {
  return parse(mailSchema, "mail");
}
