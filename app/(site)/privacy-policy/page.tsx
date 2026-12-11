import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/ui/LegalLayout";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Inter-Clean Services (Pvt) Ltd. collects, uses and protects your personal data, in line with Sri Lanka's Personal Data Protection Act.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="27 November 2026">
      <p>
        This Privacy Policy explains how {site.legalName} (&ldquo;Inter-Clean Services&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects,
        uses, shares and protects personal data when you visit {site.domain}, contact us or use our cleaning services. We are
        committed to handling personal data responsibly and in accordance with the Personal Data Protection Act, No. 9 of 2022
        of Sri Lanka (&ldquo;PDPA&rdquo;) and other applicable laws.
      </p>

      <h2>1. Who is responsible for your data</h2>
      <p>
        {site.legalName} is the controller of the personal data described in this policy. You can contact us about privacy at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>, by phone on {site.phoneDisplay}, or by post at {site.address.full}.
      </p>

      <h2>2. Personal data we collect</h2>
      <h3>2.1 Information you give us</h3>
      <ul>
        <li>
          <strong>Quote and contact form:</strong> your name, phone or WhatsApp number, e-mail address, company name (optional),
          area or city, the service you are interested in, quantity or size details, preferred date and any message you write.
        </li>
        <li>
          <strong>Bookings and service delivery:</strong> the service address, access instructions, contact person on site,
          schedule, and details about the items or premises to be cleaned (for example photographs you send us).
        </li>
        <li>
          <strong>Communications:</strong> messages you send us by e-mail, phone, WhatsApp or social media, and our replies.
        </li>
        <li>
          <strong>Billing:</strong> invoicing details such as company name, billing address and payment references. We do not
          collect or store card numbers on this website.
        </li>
      </ul>
      <h3>2.2 Information collected automatically</h3>
      <ul>
        <li>
          <strong>Technical data:</strong> our hosting provider automatically processes your IP address, browser type, device
          information and the pages you request, to deliver the website and keep it secure.
        </li>
        <li>
          <strong>Security data:</strong> to prevent spam and abuse of our forms, we keep a one-way scrambled (hashed) version
          of your IP address together with a counter for a short period (up to 24 hours).
        </li>
      </ul>

      <h2>3. How and why we use your data</h2>
      <ul>
        <li>To respond to your enquiry and prepare a quotation (steps taken at your request before entering into a contract).</li>
        <li>To schedule, deliver and follow up on cleaning services, and to issue invoices (performance of a contract).</li>
        <li>To send you an automatic confirmation e-mail summarising your request.</li>
        <li>To keep our website, forms and systems secure and prevent fraud or abuse (our legitimate interests).</li>
        <li>To meet legal, tax and accounting obligations (legal obligation).</li>
        <li>
          To send you occasional service updates or offers, only where you have agreed or where the law otherwise allows. You can
          opt out at any time.
        </li>
      </ul>
      <p>We do not sell your personal data, and we do not use it for automated decision-making that produces legal effects.</p>

      <h2>4. E-mail</h2>
      <p>
        When you submit the quote form, your details are sent by e-mail to our sales team at {site.email}, and an automatic
        confirmation is sent to the e-mail address you provided. Our e-mail is delivered through Google&rsquo;s e-mail service.
        Please do not send sensitive information (such as health, financial or identity documents) through the form or by e-mail.
      </p>

      <h2>5. Cookies</h2>
      <p>
        Our public website does not use advertising or analytics cookies. We use only strictly necessary cookies:
      </p>
      <ul>
        <li>
          A secure session cookie used only in our private administration area, to keep the authorised administrator signed in.
          It is not set for normal visitors.
        </li>
        <li>Technical cookies or storage that may be set by our hosting provider to deliver the website securely.</li>
      </ul>
      <p>
        Pages that show an embedded Google Map or links to WhatsApp, Facebook, Instagram, TikTok, X or LinkedIn may allow those
        providers to set their own cookies when you interact with them. Their use of data is governed by their own privacy
        policies. If we introduce analytics or marketing cookies in future, we will update this policy and ask for your consent
        where required.
      </p>

      <h2>6. Sharing your data</h2>
      <p>We share personal data only where needed, with:</p>
      <ul>
        <li>our staff and supervisors who need it to quote for and deliver your service;</li>
        <li>service providers that host our website, database and e-mail (for example cloud hosting, database and e-mail providers), under contractual confidentiality and security obligations;</li>
        <li>professional advisers (such as accountants and lawyers) where necessary;</li>
        <li>government or regulatory authorities where required by law.</li>
      </ul>

      <h2>7. International transfers</h2>
      <p>
        Some of our service providers may store or process data on servers outside Sri Lanka. Where this happens, we take steps
        required by the PDPA to make sure your data receives an adequate level of protection.
      </p>

      <h2>8. How long we keep your data</h2>
      <ul>
        <li>Enquiries that do not lead to a booking: up to 12 months, then deleted.</li>
        <li>Customer, booking and invoice records: for as long as needed for the service and to meet legal, tax and accounting requirements (normally up to 7 years).</li>
        <li>Anti-spam security counters: up to 24 hours.</li>
      </ul>

      <h2>9. How we protect your data</h2>
      <p>
        We use appropriate technical and organisational measures, including encrypted connections (HTTPS), access controls,
        hashed passwords, limited staff access and secure service providers. No method of transmission or storage is completely
        secure, but we work to protect your data and will act promptly if an incident occurs, including notifying the Data
        Protection Authority and affected people where required.
      </p>

      <h2>10. Your rights</h2>
      <p>Subject to the PDPA, you have the right to:</p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>ask us to correct inaccurate or incomplete data;</li>
        <li>ask us to erase your data, or to stop or restrict processing, in certain circumstances;</li>
        <li>withdraw consent at any time where we rely on consent;</li>
        <li>ask us to review a decision made solely by automated means (we do not make such decisions).</li>
      </ul>
      <p>
        To exercise your rights, contact us at <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to verify your
        identity. If you are not satisfied with our response, you may complain to the Data Protection Authority of Sri Lanka.
      </p>

      <h2>11. Children</h2>
      <p>Our website and services are intended for adults. We do not knowingly collect personal data from children.</p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top shows when it was last changed.
        Significant changes will be highlighted on this page.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about this policy? Contact {site.legalName} at <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
        {site.phoneDisplay}. See also our <Link href="/terms-of-service">Terms of Service</Link>.
      </p>
    </LegalLayout>
  );
}
