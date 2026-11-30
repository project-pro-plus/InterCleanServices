import Link from "next/link";
import { whatsappHref } from "@/shared/whatsapp";
import { Icon, WhatsAppIcon } from "./Icon";

/** Contact call-to-action band used at the bottom of most pages. */
export function CtaBand({
  title = "Ready for a cleaner, fresher space?",
  text = "Tell us what you need and get a free, no-obligation quote. We will contact you.",
  quoteHref = "/contact#quote",
  serviceName,
}: {
  title?: string;
  text?: string;
  quoteHref?: string;
  serviceName?: string;
}) {
  return (
    <section className="section bg-light">
      <div className="container-site">
        <div className="reveal relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute -top-20 -right-10 size-72 rounded-full bg-aqua/20 blur-2xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl text-white sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-xl text-lg text-[#DCE7EF]">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link href={quoteHref} className="btn-primary whitespace-nowrap">
                Get a Free Quote <Icon name="arrow-right" />
              </Link>
              <a href={whatsappHref(serviceName)} target="_blank" rel="noopener noreferrer" className="btn-outline-light whitespace-nowrap">
                <WhatsAppIcon className="size-5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
