import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Zap, Clock } from "lucide-react";
import { MultiStepRequestForm } from "@/components/forms/multi-step-request-form";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { StatRow } from "@/components/marketing/stat-row";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PricingTable } from "@/components/marketing/pricing-table";
import { CertificationBadges } from "@/components/marketing/certification-badges";
import { ReviewList } from "@/components/marketing/review-list";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { buildFaqPageSchema } from "@/lib/seo/structured-data/faq-page";
import { buildAggregateRatingSchema } from "@/lib/seo/structured-data/review";
import { company } from "@/data/company";
import { getService } from "@/data/services";
import { getFaqItems } from "@/data/faq";
import { reviews } from "@/data/reviews";
import { heroStats } from "@/data/trust-stats";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  description:
    "Vraag snel en betrouwbaar uw energielabel of bouwkundige keuring aan in Breda en omstreken. Erkende adviseurs, vaste prijzen vanaf €210, levering binnen 24 uur.",
};

const homepageFaqSlugs = [
  "boete-energielabel",
  "wanneer-verplicht",
  "geldigheid-label",
  "nhg-bouwkundige-keuring",
  "kosten-bouwkundige-keuring",
  "spoedaanvraag",
];

const usps = [
  {
    icon: Clock,
    title: "Binnen 24 uur",
    description: "Bij spoed staat uw adviseur vaak al de volgende dag op de stoep.",
  },
  {
    icon: ShieldCheck,
    title: "Vaste prijzen",
    description: "Geen verborgen kosten — u weet vooraf precies waar u aan toe bent.",
  },
  {
    icon: Zap,
    title: "Label + keuring in één bezoek",
    description: "Combineer beide diensten en bespaar tijd met één afspraak.",
  },
];

export default function HomePage() {
  const energielabelService = getService("energielabel-woning")!;
  const faqItems = getFaqItems(homepageFaqSlugs);

  return (
    <>
      <JsonLd
        data={[buildAggregateRatingSchema(company), buildFaqPageSchema(faqItems)]}
      />

      <section className="border-b border-border bg-surface-alt">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center gap-6">
            <Eyebrow>BRL9500-gecertificeerd in Breda</Eyebrow>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
              Energielabel of bouwkundige keuring nodig in Breda?
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Wettelijk verplicht, snel geregeld. Erkende adviseurs, vaste prijzen vanaf{" "}
              €{energielabelService.priceFrom}, en levering binnen 24 uur bij spoed.
            </p>
            <StatRow stats={heroStats} />
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {usps.map((usp) => (
                <li key={usp.title} className="flex flex-col gap-2">
                  <usp.icon aria-hidden="true" className="h-6 w-6 text-primary" />
                  <p className="text-sm font-semibold text-foreground">{usp.title}</p>
                  <p className="text-xs text-muted-foreground">{usp.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="aanvragen">
            <MultiStepRequestForm />
          </div>
        </div>
      </section>

      <HowItWorks />

      <section
        id="prijzen"
        aria-labelledby="prijzen-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-3">
          <Eyebrow>Transparante prijzen</Eyebrow>
          <h2 id="prijzen-heading" className="text-2xl font-bold text-foreground sm:text-3xl">
            Prijzen energielabel woning
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Transparante staffelprijzen per woningtype. Voor bouwkundige keuringen en onze
            overige diensten bekijkt u de prijzen op de betreffende dienstpagina.
          </p>
        </div>
        <div className="mt-8">
          <PricingTable pricingTable={energielabelService.pricingTable} />
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/diensten/energielabel-woning"
            className={buttonVariants({ variant: "outline" })}
          >
            Bekijk energielabel woning
          </Link>
          <Link
            href="/diensten/bouwkundige-keuring"
            className={buttonVariants({ variant: "outline" })}
          >
            Bekijk bouwkundige keuring
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="certificeringen-heading"
        className="border-y border-border bg-surface-alt"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2
            id="certificeringen-heading"
            className="text-2xl font-bold text-foreground sm:text-3xl"
          >
            Erkend en gecertificeerd
          </h2>
          <div className="mt-8">
            <CertificationBadges />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="reviews-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <Eyebrow>Klantervaringen</Eyebrow>
        <h2 id="reviews-heading" className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
          Wat klanten zeggen
        </h2>
        <div className="mt-8">
          <ReviewList reviews={reviews} />
        </div>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <h2 id="faq-heading" className="text-2xl font-bold text-foreground sm:text-3xl">
          Veelgestelde vragen
        </h2>
        <div className="mt-8">
          <FaqAccordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
