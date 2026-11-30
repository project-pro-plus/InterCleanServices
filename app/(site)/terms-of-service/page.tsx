import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/ui/LegalLayout";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the Inter Clean Services website and booking our cleaning services in Sri Lanka.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="27 November 2026">
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) apply to your use of {site.domain} and to cleaning services provided by{" "}
        {site.legalName} (&ldquo;Inter Clean Services&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), a company registered in Sri Lanka.
        By using our website or booking a service, you agree to these Terms. A signed contract or written quotation for a
        specific job takes priority over these Terms where they differ.
      </p>

      <h2>1. Using this website</h2>
      <ul>
        <li>Website content is for general information. Prices, availability and service details are confirmed only in a written quotation.</li>
        <li>You must not misuse the website, including by submitting false information, attempting to gain unauthorised access, or sending spam or harmful code.</li>
        <li>All website content, including text, logos and graphics, belongs to {site.legalName} or its licensors and may not be copied for commercial use without permission.</li>
      </ul>

      <h2>2. Quotations</h2>
      <ul>
        <li>Quotations are based on the information you provide (for example size, number of items, condition and access). If the actual work differs, we will explain any change in price before continuing.</li>
        <li>Unless stated otherwise, a quotation is valid for 30 days.</li>
        <li>Submitting the contact form is a request for a quote, not a confirmed booking.</li>
      </ul>

      <h2>3. Bookings</h2>
      <ul>
        <li>A booking is confirmed when we confirm the date, time, scope and price to you in writing (e-mail, WhatsApp or signed agreement).</li>
        <li>Corporate contracts (such as janitorial contracts) are governed by a separate written agreement.</li>
        <li>You agree to give our team safe access to the premises or vehicle at the agreed time, along with electricity and water where needed.</li>
        <li>Please remove or secure valuables, fragile items, cash and confidential documents from areas to be cleaned, and tell us about any delicate surfaces, known defects or special care instructions before work starts.</li>
      </ul>

      <h2>4. Cancellations and rescheduling</h2>
      <ul>
        <li>You may cancel or reschedule free of charge if you give us at least 24 hours&rsquo; notice before the booked time.</li>
        <li>For cancellations with less than 24 hours&rsquo; notice, or if our team cannot access the premises at the booked time, we may charge a call-out fee of up to 25% of the quoted price to cover travel and staff costs.</li>
        <li>Corporate contracts follow the notice period stated in the contract.</li>
        <li>We may need to reschedule because of severe weather, safety concerns, staff illness or other events outside our control. We will tell you as early as possible and offer the next available slot; no fee applies to you in that case.</li>
      </ul>

      <h2>5. Payment</h2>
      <ul>
        <li>Payment terms are stated on the quotation or invoice. Unless agreed otherwise, home services are payable on completion and corporate invoices within the period stated on the invoice.</li>
        <li>Prices are in Sri Lankan Rupees (LKR) and include or exclude taxes as stated on the quotation.</li>
      </ul>

      <h2>6. Service results</h2>
      <ul>
        <li>We clean with professional care, suitable methods and equipment. Some stains, odours, discolouration or wear (for example old, set-in, dye, bleach or heat damage) may not be fully removable. We will tell you honestly before starting if we expect limited results.</li>
        <li>Drying times are estimates and depend on fabric, weather and ventilation.</li>
        <li>If you are not satisfied with any part of the work, please tell us within 48 hours of completion. We will inspect the issue and, where appropriate, re-clean the affected area at no charge.</li>
      </ul>

      <h2>7. Liability</h2>
      <ul>
        <li>We take care to avoid damage. If our team damages your property through our negligence, please report it within 48 hours with photographs. We will investigate and, where we are responsible, repair, arrange repair, or pay reasonable compensation up to the value of the service fee for that job, unless a higher amount is agreed in a written contract or required by law.</li>
        <li>We are not responsible for: pre-existing damage or defects; items that were not reported as delicate or valuable; damage caused by faulty fittings or manufacturing defects; colour run or shrinkage in fabrics that are not colour-fast where we performed a test and informed you; or loss of unsecured valuables.</li>
        <li>We are not liable for indirect or consequential losses such as loss of business, profit or use.</li>
        <li>Nothing in these Terms limits liability that cannot be limited under Sri Lankan law, including liability for death or personal injury caused by negligence, or your rights under the Consumer Affairs Authority Act, No. 9 of 2003.</li>
      </ul>

      <h2>8. Health and safety</h2>
      <p>
        Our teams follow safe-working procedures and use cleaning products according to manufacturers&rsquo; instructions. Please
        tell us about allergies, pets, children, medical conditions or hazards on site so we can plan accordingly. Our staff may
        refuse to work in unsafe conditions.
      </p>

      <h2>9. Staff and non-solicitation (corporate clients)</h2>
      <p>
        Corporate clients agree not to directly employ or engage our staff assigned to their premises during the contract and for
        6 months afterwards without our written consent.
      </p>

      <h2>10. Privacy</h2>
      <p>
        We handle personal data as described in our <Link href="/privacy-policy">Privacy Policy</Link>, in line with the Personal
        Data Protection Act, No. 9 of 2022.
      </p>

      <h2>11. Changes to these Terms</h2>
      <p>We may update these Terms from time to time. The version on this page at the time of your booking applies to that booking.</p>

      <h2>12. Governing law</h2>
      <p>
        These Terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka. Disputes will first be discussed in
        good faith; if unresolved, they are subject to the jurisdiction of the courts of Sri Lanka.
      </p>

      <h2>13. Contact</h2>
      <p>
        {site.legalName} &middot; <a href={`mailto:${site.email}`}>{site.email}</a> &middot; {site.phoneDisplay} &middot;{" "}
        {site.address.full}
      </p>
    </LegalLayout>
  );
}
