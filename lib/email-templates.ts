import "server-only";
import { site } from "@/content/site";
import { siteUrl } from "@/shared/site-url";

/** Escapes text for safe use inside HTML e-mails. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const nl2br = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

function layout(title: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:#F4F7FA;font-family:Arial,Helvetica,sans-serif;color:#1D2B36;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F7FA;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #DDE5EC;">
        <tr><td style="background:#0B3C5D;padding:22px 28px;">
          <div style="font-size:20px;font-weight:bold;color:#FFFFFF;letter-spacing:.5px;">INTER-CLEAN SERVICES</div>
          <div style="font-size:13px;color:#8EE3E9;margin-top:4px;">${escapeHtml(site.tagline)}</div>
        </td></tr>
        <tr><td style="padding:28px;font-size:15px;line-height:1.6;">${bodyHtml}</td></tr>
        <tr><td style="background:#F4F7FA;padding:18px 28px;font-size:12px;color:#4A5B69;">
          ${escapeHtml(site.legalName)} &middot; ${escapeHtml(site.phoneDisplay)} &middot; ${escapeHtml(site.email)} &middot; ${escapeHtml(site.domain)}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

export interface EnquiryDetails {
  name: string;
  phone: string;
  email: string;
  company: string;
  area: string;
  serviceName: string;
  serviceGroup: string;
  quantity: string;
  preferredDate: string;
  message: string;
  submittedAt: string;
}

function rows(d: EnquiryDetails): [string, string][] {
  return [
    ["Name", d.name],
    ["Phone / WhatsApp", d.phone],
    ["Email", d.email],
    ["Company", d.company || "-"],
    ["Area / City", d.area],
    ["Service", d.serviceGroup ? `${d.serviceName} (${d.serviceGroup})` : d.serviceName],
    ["Quantity / size", d.quantity || "-"],
    ["Preferred date", d.preferredDate || "-"],
    ["Message", d.message || "-"],
    ["Submitted", d.submittedAt],
  ];
}

function table(d: EnquiryDetails): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:16px 0;">
${rows(d)
  .map(
    ([k, v]) =>
      `<tr><td style="padding:10px 12px;border-bottom:1px solid #DDE5EC;width:38%;font-weight:bold;color:#0B3C5D;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:10px 12px;border-bottom:1px solid #DDE5EC;vertical-align:top;">${nl2br(v)}</td></tr>`,
  )
  .join("\n")}
</table>`;
}

function textTable(d: EnquiryDetails): string {
  return rows(d)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

/** (a) Notification to the sales inbox. */
export function enquiryNotification(d: EnquiryDetails) {
  const digits = d.phone.replace(/\D/g, "");
  const waNumber = digits.startsWith("0") ? `94${digits.slice(1)}` : digits;
  const html = layout(
    "New quote request",
    `<h1 style="font-size:20px;color:#0B3C5D;margin:0 0 8px;">New quote request</h1>
     <p style="margin:0 0 8px;">A new enquiry was submitted on ${escapeHtml(site.domain)}. Reply to this e-mail to answer the customer directly.</p>
     ${table(d)}
     <p style="margin:16px 0 0;">
       <a href="tel:${escapeHtml(digits)}" style="display:inline-block;background:#0B3C5D;color:#FFFFFF;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:bold;margin-right:8px;">Call customer</a>
       <a href="https://wa.me/${escapeHtml(waNumber)}" style="display:inline-block;background:#4CAF50;color:#000000;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:bold;">WhatsApp customer</a>
     </p>
     <p style="margin:18px 0 0;font-weight:bold;color:#0B6E76;">Promised response time: within 2 hours.</p>`,
  );
  const text = `New quote request from ${site.domain}\n\n${textTable(d)}\n\nPromised response time: within 2 hours.`;
  return { subject: `New quote request: ${d.serviceName} - ${d.name}`, html, text };
}

/** (b) Auto-reply to the customer. */
export function enquiryAutoReply(d: EnquiryDetails) {
  const html = layout(
    "We received your request",
    `<h1 style="font-size:20px;color:#0B3C5D;margin:0 0 12px;">Thank you, ${escapeHtml(d.name)}!</h1>
     <p style="margin:0 0 12px;">We have received your request for <strong>${escapeHtml(d.serviceName)}</strong>.</p>
     <p style="margin:0 0 12px;font-size:17px;font-weight:bold;color:#0B6E76;">We will contact you.</p>
     <p style="margin:0 0 4px;">Here is a summary of what you sent us:</p>
     ${table(d)}
     <p style="margin:12px 0;">Need to add something? Simply reply to this e-mail, call us on <a href="tel:${site.phoneE164}" style="color:#0B6E76;">${escapeHtml(site.phoneDisplay)}</a> or message us on <a href="https://wa.me/${site.whatsappNumber}" style="color:#0B6E76;">WhatsApp</a>.</p>
     <p style="margin:16px 0 0;">Kind regards,<br><strong>${escapeHtml(site.legalName)}</strong><br><a href="${escapeHtml(siteUrl())}" style="color:#0B6E76;">${escapeHtml(site.domain)}</a></p>
     <p style="margin:20px 0 0;font-size:12px;color:#4A5B69;">You are receiving this e-mail because this address was entered in the quote form on ${escapeHtml(site.domain)}. If this was not you, please ignore this message.</p>`,
  );
  const text = `Thank you, ${d.name}!\n\nWe have received your request for ${d.serviceName}.\nWe will contact you.\n\nSummary:\n${textTable(d)}\n\nNeed to add something? Reply to this e-mail, call ${site.phoneDisplay} or WhatsApp us.\n\n${site.legalName}\n${siteUrl()}`;
  return { subject: `We received your request - ${site.name}`, html, text };
}

/** Forgot-password e-mail to the admin recovery address. */
export function tempPasswordEmail(username: string, tempPassword: string, expiresMinutes: number) {
  const html = layout(
    "Temporary admin password",
    `<h1 style="font-size:20px;color:#0B3C5D;margin:0 0 12px;">Temporary admin password</h1>
     <p style="margin:0 0 12px;">A password reset was requested for the ${escapeHtml(site.name)} blog admin.</p>
     <table role="presentation" cellpadding="0" cellspacing="0" style="margin:12px 0;border-collapse:collapse;">
       <tr><td style="padding:8px 12px;font-weight:bold;color:#0B3C5D;">Username</td><td style="padding:8px 12px;font-family:Consolas,monospace;font-size:16px;">${escapeHtml(username)}</td></tr>
       <tr><td style="padding:8px 12px;font-weight:bold;color:#0B3C5D;">Temporary password</td><td style="padding:8px 12px;font-family:Consolas,monospace;font-size:16px;">${escapeHtml(tempPassword)}</td></tr>
     </table>
     <ul style="margin:12px 0;padding-left:20px;">
       <li>It expires in ${expiresMinutes} minutes and can be used only once.</li>
       <li>After signing in you must choose a new password.</li>
       <li>Your current password keeps working until you change it.</li>
     </ul>
     <p style="margin:12px 0 0;">If you did not request this, you can ignore this e-mail; nothing changes unless the temporary password is used.</p>`,
  );
  const text = `Temporary admin password for ${site.name}\n\nUsername: ${username}\nTemporary password: ${tempPassword}\n\nIt expires in ${expiresMinutes} minutes and works once. You must choose a new password after signing in. Your current password keeps working until you change it.\nIf you did not request this, ignore this e-mail.`;
  return { subject: `${site.name} admin: temporary password`, html, text };
}
