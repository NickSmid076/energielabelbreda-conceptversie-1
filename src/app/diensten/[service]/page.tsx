import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Euro } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MultiStepRequestForm } from "@/components/forms/multi-step-request-form";
import { PricingTable } from "@/components/marketing/pricing-table";
import { LegalClaims } from "@/components/marketing/legal-claims";
import { CertificationBadges } from "@/components/marketing/certification-badges";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { buildServiceMetadata } from "@/lib/seo/metadata";
import { buildServiceSchema } from "@/lib/seo/structured-data/service";
import { buildFaqPageSchema } from "@/lib/seo/structured-data/faq-page";
import { buildAggregateRatingSchema } from "@/lib/seo/structured-data/review";
import { buildBreadcrumbListSchema } from "@/lib/seo/structured-data/breadcrumb-list";
import { SITE_URL } from "@/lib/seo/site";
import { services, getService } from "@/data/services";
import { getFaqItems } from "@/data/faq";
import { company } from "@/data/company";

const categoryLabels: Record<string, string> = {
  energielabel: "Energielabel",
  keuring: "Bouwkundige keuring",
  combi: "Combipakket",
};

export function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildServiceMetadata(service);
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const faqItems = getFaqItems(service.faqSlugs);
  const relatedServices = service.relatedServiceSlugs
    .map((relatedSlug) => getService(relatedSlug))
    .filter((s) => s !== undefined);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Diensten", href: "/#prijzen" },
    { name: service.name, href: `/diensten/${service.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildServiceSchema(service, company),
          buildFaqPageSchema(faqItems),
          buildAggregateRatingSchema(company),
          buildBreadcrumbListSchema(
            crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.href}` }))
          ),
        ]}
      />

      <section className="border-b border-border bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumbs crumbs={crumbs} />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center gap-4">
              <Eyebrow>{categoryLabels[service.category] ?? "Dienst"}</Eyebrow>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                {service.name}
              </h1>
              <p className="text-lg text-muted-foreground">{service.shortDescription}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>
                  <Euro aria-hidden="true" className="h-3.5 w-3.5" />
                  Vanaf €{service.priceFrom}
                </Badge>
                <Badge variant="outline">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                  {service.turnaroundTime}
                </Badge>
              </div>
            </div>
            <MultiStepRequestForm defaultServiceSlug={service.slug} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        {service.description.map((paragraph) => (
          <p key={paragraph} className="mb-4 text-muted-foreground">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-10 text-xl font-bold text-foreground">Wat zit er in het rapport?</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {service.reportContents.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-muted-foreground">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-success" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="prijzen-service-heading" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 id="prijzen-service-heading" className="text-xl font-bold text-foreground">
          Prijzen per woningtype
        </h2>
        <div className="mt-4">
          <PricingTable pricingTable={service.pricingTable} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <LegalClaims claims={service.legalClaims} />
      </section>

      <section aria-labelledby="certificeringen-service-heading" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 id="certificeringen-service-heading" className="text-xl font-bold text-foreground">
          Erkend en gecertificeerd
        </h2>
        <div className="mt-4">
          <CertificationBadges slugs={service.certificationSlugs} />
        </div>
      </section>

      {faqItems.length > 0 && (
        <section aria-labelledby="faq-service-heading" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 id="faq-service-heading" className="text-xl font-bold text-foreground">
            Veelgestelde vragen
          </h2>
          <div className="mt-4">
            <FaqAccordion items={faqItems} />
          </div>
        </section>
      )}

      {relatedServices.length > 0 && (
        <section aria-labelledby="gerelateerd-heading" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 id="gerelateerd-heading" className="text-xl font-bold text-foreground">
            Gerelateerde diensten
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {relatedServices.map((related) => (
              <li key={related.slug}>
                <Link
                  href={`/diensten/${related.slug}`}
                  className="inline-flex items-center rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  {related.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
