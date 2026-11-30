"use server";

import { getService } from "@/content/services";
import { formatIsoDay } from "@/shared/dates";
import {
  contactFormDataToObject,
  contactSchema,
  fieldErrorsFrom,
  type ContactState,
} from "@/shared/validation/contact";
import { clientIp, hashIdentifier, isSameOrigin } from "@/lib/request";
import { RULES, hitAll } from "@/lib/rate-limit";
import { salesInbox, sendMail } from "@/lib/mailer";
import { enquiryAutoReply, enquiryNotification, type EnquiryDetails } from "@/lib/email-templates";
import { site } from "@/content/site";

const GENERIC_ERROR = `Sorry, we could not send your request right now. Please try again in a few minutes, or call / WhatsApp us on ${site.phoneDisplay}.`;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = contactFormDataToObject(formData);

  // 1. Same-origin check
  if (!(await isSameOrigin())) {
    return { status: "error", message: GENERIC_ERROR, values: raw };
  }

  // 2. Honeypot: real visitors never see or fill this field. Pretend success.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success", message: "Thank you! Your request has been sent. We will contact you." };
  }

  // 3. Validation (same schema as the browser)
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: fieldErrorsFrom(parsed.error),
      values: raw,
    };
  }
  const data = parsed.data;

  // 4. Rate limiting (stored in MongoDB). If the database is unreachable we
  //    log it and continue, so genuine customers are never blocked by an outage.
  try {
    const ipId = hashIdentifier(await clientIp());
    const allowed = await hitAll([
      { rule: RULES.contactPerIp, id: ipId },
      { rule: RULES.contactPerIpDaily, id: ipId },
      { rule: RULES.contactGlobalDaily, id: "all" },
    ]);
    if (!allowed) {
      return {
        status: "error",
        message: `You have sent several requests in a short time. Please wait a few minutes, or call / WhatsApp us on ${site.phoneDisplay}.`,
        values: raw,
      };
    }
  } catch (err) {
    console.error("[contact] rate-limit check failed:", err instanceof Error ? err.message : "unknown error");
  }

  // 5. Build and send both e-mails (awaited before responding)
  const service = getService(data.service);
  const details: EnquiryDetails = {
    name: data.name,
    phone: data.phone,
    email: data.email,
    company: data.company ?? "",
    area: data.area,
    serviceName: service?.name ?? "Other / not sure",
    serviceGroup: service?.category.group ?? "",
    quantity: data.quantity ?? "",
    preferredDate: data.preferredDate ? formatIsoDay(data.preferredDate) : "",
    message: data.message ?? "",
    submittedAt: new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", dateStyle: "long", timeStyle: "short" }).format(new Date()) + " (Sri Lanka time)",
  };

  try {
    const notification = enquiryNotification(details);
    await sendMail({
      to: salesInbox(),
      subject: notification.subject,
      html: notification.html,
      text: notification.text,
      replyTo: { name: data.name, address: data.email },
    });
  } catch (err) {
    console.error("[contact] notification e-mail failed:", err instanceof Error ? err.message : "unknown error");
    return { status: "error", message: GENERIC_ERROR, values: raw };
  }

  try {
    const reply = enquiryAutoReply(details);
    await sendMail({ to: data.email, subject: reply.subject, html: reply.html, text: reply.text });
  } catch (err) {
    // The team already has the enquiry, so the visitor still gets a success message.
    console.error("[contact] auto-reply e-mail failed:", err instanceof Error ? err.message : "unknown error");
  }

  return {
    status: "success",
    message: `Thank you, ${data.name}! Your request has been sent. We will contact you. A copy has been e-mailed to you.`,
  };
}
