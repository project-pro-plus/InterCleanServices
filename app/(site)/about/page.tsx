import type { Metadata } from "next";
import Image from "next/image";
import {
  certifications,
  equipment,
  equipmentImage,
  experience,
  mission,
  stats,
  story,
  storyImage,
  values,
  vision,
} from "@/content/about";
import { site } from "@/content/site";
import { imageUrl } from "@/shared/images";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { CriNote } from "@/components/ui/CriNote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { positioning } from "@/content/chemicals";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Over four decades of specialist cleaning in Sri Lanka, now focused on non-janitorial carpet, sofa, curtain and blind cleaning for corporate clients. Registered in 2006 and now entering a new chapter under new ownership, led by CEO Jothiyraj Muthalisamy.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Inter-Clean Services", url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Over 40 years of deep clean, fresh living."
        description={`${site.legalName} - non-janitorial specialist cleaning for corporate clients across Sri Lanka, built on over four decades of experience. Based in Colombo 05.`}
        crumbs={[{ label: "About Us" }]}
      >
        <ul aria-label="What we are" className="flex flex-col gap-2 font-heading font-semibold sm:flex-row sm:flex-wrap sm:gap-x-6">
          {positioning.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Icon name="check-circle" className="size-5 shrink-0 text-aqua" /> {p}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Story */}
      <section className="section">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="text-3xl sm:text-4xl">{story.heading}</h2>
            <div className="mt-6 space-y-4 text-justify text-lg leading-relaxed hyphens-auto">
              {story.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-6 font-semibold text-navy">
              {site.contactPerson.name}, {site.contactPerson.role}
            </p>
          </div>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lift">
              <Image src={imageUrl(storyImage.src)} alt={storyImage.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </figure>
        </div>
      </section>

      {/* Stats - SAMPLE - VERIFY (see content/about.ts) */}
      <section className="bg-navy py-14 text-white" aria-label="Company in numbers">
        <dl className="container-site grid grid-cols-2 gap-8 text-center max-[359px]:gap-x-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value} className="flex flex-col-reverse">
              <dt className="mt-2 text-[#DCE7EF] max-[359px]:text-sm">
                {s.label[0]}
                <br className="sm:hidden" /> {s.label[1]}
              </dt>
              <dd className="font-heading text-4xl font-bold text-aqua-300 sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission & vision */}
      <section className="section">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="card reveal p-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-aqua-300">
                <Icon name="check-circle" className="size-6" />
              </span>
              <h2 className="text-2xl">Our mission</h2>
            </div>
            <p className="mt-3 text-lg leading-relaxed">{mission}</p>
          </div>
          <div className="card reveal p-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-aqua-300">
                <Icon name="eye" className="size-6" />
              </span>
              <h2 className="text-2xl">Our vision</h2>
            </div>
            <p className="mt-3 text-lg leading-relaxed">{vision}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-light">
        <div className="container-site">
          <SectionHeading eyebrow="Our values" title="What guides our work" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <li key={v.title} className="card reveal p-6">
                <h3 className="text-lg">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience & equipment */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="text-3xl sm:text-4xl">What our teams specialise in</h2>
            <ul className="mt-6 space-y-3">
              {experience.map((e) => (
                <li key={e} className="flex gap-3 text-lg">
                  <Icon name="check-circle" className="mt-1 size-5 shrink-0 text-green-600" /> {e}
                </li>
              ))}
            </ul>
            <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-3xl shadow-card">
              <Image src={imageUrl(equipmentImage.src)} alt={equipmentImage.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Equipment</p>
            <h2 className="text-3xl sm:text-4xl">Professional tools for better results</h2>
            <ul className="mt-6 grid gap-4">
              {equipment.map((item) => (
                <li key={item.name} className="flex gap-4 rounded-2xl border border-line p-5">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-100 text-aqua-700">
                    <Icon name="machine" className="size-6" />
                  </span>
                  <span>
                    <span className="block font-heading font-semibold text-navy">{item.name}</span>
                    <span className="text-muted">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <CriNote className="lg:col-span-2" />
        </div>
      </section>

      {/* Certifications - PLACEHOLDERS - hode untill get a certification */}
      {/* <section className="section bg-light">
        <div className="container-site">
          <SectionHeading
            eyebrow="Certifications"
            title="Registrations and certifications"
            description="Certificate logos will be shown here once confirmed. (Placeholders)"
          />
          <ul className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
            {certifications.map((c, i) => (
              <li key={c.name} className="card flex flex-col items-center p-6 text-center">
                <Image src={`/images/certificates/certificate-placeholder-${i + 1}.svg`} alt={`${c.name} (placeholder logo)`} width={240} height={160} className="h-auto w-48" />
                <p className="mt-4 font-semibold text-navy">{c.name}</p>
                <p className="mt-1 text-sm text-muted">{c.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section> */}

      <CtaBand title="Let's keep your space fresh" />
    </>
  );
}
