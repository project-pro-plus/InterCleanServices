import Link from "next/link";
import type { Service } from "@/content/services";
import { quoteHref } from "@/content/services";
import { whatsappHref } from "@/shared/whatsapp";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";

/** One expandable service inside a category page. */
export function ServiceDetails({ service, defaultOpen = false }: { service: Service; defaultOpen?: boolean }) {
  return (
    <details id={service.slug} open={defaultOpen} className="group card overflow-hidden open:shadow-lift">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 sm:p-8 [&::-webkit-details-marker]:hidden">
        <span>
          <h2 className="text-2xl sm:text-3xl">{service.name}</h2>
          <span className="mt-2 block text-muted">{service.summary}</span>
        </span>
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-aqua-100 text-aqua-700 transition-transform group-open:rotate-180">
          <Icon name="chevron-down" className="size-6" />
          <span className="sr-only">Show or hide details</span>
        </span>
      </summary>

      <div className="border-t border-line px-6 pt-6 pb-8 sm:px-8">
        <p className="max-w-3xl text-lg leading-relaxed">{service.description}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl">What is included</h3>
            <ul className="mt-4 space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex gap-3">
                  <Icon name="check-circle" className="mt-0.5 size-5 shrink-0 text-green-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl">Who it is for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.whoFor.map((w) => (
                <li key={w} className="rounded-full bg-light px-4 py-2 text-sm font-medium text-navy">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl">Our process</h3>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-light p-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-navy font-heading font-bold text-white">{i + 1}</span>
                  <h4 className="text-lg leading-snug">{step.title}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10">
          <h3 className="text-xl">Frequently asked questions</h3>
          <div className="mt-4 divide-y divide-line rounded-2xl border border-line">
            {service.faqs.map((faq) => (
              <details key={faq.q} className="group/faq p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Icon name="plus" className="size-5 shrink-0 text-aqua-700 transition-transform group-open/faq:rotate-45" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={quoteHref(service.slug)} className="btn-primary">
            Get a quote for {service.name} <Icon name="arrow-right" />
          </Link>
          <a href={whatsappHref(service.name)} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <WhatsAppIcon className="size-5" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </details>
  );
}
