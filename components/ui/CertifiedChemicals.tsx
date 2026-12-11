import Image from "next/image";
import { certifiedChemicals, criStatement } from "@/content/chemicals";
import { imageUrl } from "@/shared/images";
import { Icon } from "./Icon";

/** Navy band explaining why we only use internationally certified chemicals. */
export function CertifiedChemicals({ headingId = "chemicals-heading" }: { headingId?: string }) {
  return (
    <section
      className="section relative isolate overflow-hidden bg-navy text-white"
      aria-labelledby={headingId}
    >
      <Image
        src={imageUrl(certifiedChemicals.image)}
        alt=""
        fill
        sizes="100vw"
        quality={60}
        className="-z-20 object-cover"
      />
      {/* Blue overlay keeps the white text readable over the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-br from-navy-900/95 via-navy/85 to-navy-600/80"
      />
      <div className="container-site">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-aqua-300 uppercase">
            {certifiedChemicals.eyebrow}
          </p>
          <h2 id={headingId} className="text-3xl leading-tight text-white sm:text-4xl">
            {certifiedChemicals.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#DCE7EF]">{certifiedChemicals.intro}</p>
        </div>
        {/* Shrink-to-fit grid of equal (1fr) columns: every card is as wide as
            the longest card's content. Each card spans 2 half-columns so the
            leftover cards on the last row can start half a card in, centred
            (2 per row on tablets, 3 + 2 on larger screens). */}
        <ul className="grid gap-3 sm:mx-auto sm:w-fit sm:grid-cols-4 lg:grid-cols-6">
          {certifiedChemicals.benefits.map((b) => (
            <li
              key={b.title}
              className="reveal flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card sm:col-span-2 sm:last:col-start-2 lg:last:col-start-auto lg:[&:nth-child(4)]:col-start-2"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-aqua-100 text-aqua-700">
                <Icon name={b.icon} className="size-5" />
              </span>
              <span className="font-heading font-semibold text-navy">{b.title}</span>
            </li>
          ))}
        </ul>
        {/* Styled like the eyebrow above the heading, but in sentence case and larger. */}
        <p className="mx-auto mt-8 max-w-6xl text-center text-xl leading-snug font-semibold text-aqua-300 sm:text-[1.75rem]">{criStatement}</p>
      </div>
    </section>
  );
}
