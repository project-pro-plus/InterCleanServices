import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { mailEnv } from "./env";
import { site } from "@/content/site";

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (transporter) return transporter;
  const env = mailEnv();
  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465, // 465 = implicit TLS
    requireTLS: env.SMTP_PORT === 587, // 587 = STARTTLS (must upgrade)
    auth: { user: env.SMTP_USER, pass: env.SMTP_APP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return transporter;
}

/** Removes characters that could break an e-mail header. */
export function headerSafe(value: string, max = 150): string {
  return value.replace(/[\r\n\t\0]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export interface OutgoingMail {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: { name: string; address: string };
}

/** Sends one e-mail and resolves only after the SMTP server accepted it. */
export async function sendMail(mail: OutgoingMail): Promise<void> {
  const env = mailEnv();
  await getTransporter().sendMail({
    from: { name: site.name, address: env.SMTP_USER },
    to: mail.to,
    subject: headerSafe(mail.subject, 200),
    html: mail.html,
    text: mail.text,
    replyTo: mail.replyTo ? { name: headerSafe(mail.replyTo.name, 100), address: headerSafe(mail.replyTo.address, 254) } : undefined,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}

export function salesInbox(): string {
  return mailEnv().MAIL_TO;
}
