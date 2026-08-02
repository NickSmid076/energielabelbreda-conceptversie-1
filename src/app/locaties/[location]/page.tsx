import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MultiStepRequestForm } from "@/components/forms/multi-step-request-form";
import { ReviewList } from "@/components/marketing/review-list";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { buildLocationMetadata } from "@/lib/seo/metadata";
import { buildLocalBusinessSchema } from "@/lib/seo/structured-data/local-business";
import { buildBreadcrumbListSchema } from "@/lib/seo/structured-data/breadcrumb-list";
import { SITE_URL } from "@/lib/seo/site";
import { locations, getLocation } from "@/data/locations";
import { getService } from "@/data/services";
import { reviews } from "@/data/reviews";
import { company } from "@/data/company";

export function generateStaticParams() {
  return locations.map((location) => ({ location: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location: slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return buildLocationMetadata(location);
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location: slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const offeredServices = location.serviceSlugs
    .map((serviceSlug) => getService(serviceSlug))
    .filter((s) => s !== undefined);

  const parentLocation = location.parentSlug ? getLocation(location.parentSlug) : undefined;

  const localReviews = reviews.filter((review) => review.locationSlug === location.slug);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Locaties", href: "/locaties/breda" },
    ...(parentLocation
      ? [{ name: parentLocation.name, href: `/locaties/${parentLocation.slug}` }]
      : []),
    { name: location.name, href: `/locaties/${location.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildLocalBusinessSchema(company, location),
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
              <Eyebrow>
                <MapPin aria-hidden="true" className="h-3 w-3" />
                {location.type === "wijk" && parentLocation
                  ? `Wijk van ${parentLocation.name}`
                  : location.type === "gemeente"
                    ? "Gemeente"
                    : "Stad"}
              </Eyebrow>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                Energielabel &amp; bouwkundige keuring in {location.name}
              </h1>
              {location.localIntro.map((paragraph) => (
                <p key={paragraph} className="text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              <Badge variant="outline" className="w-fit">
                <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                Doorlooptijd: {location.turnaroundTime}
              </Badge>
            </div>
            <MultiStepRequestForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-foreground">Wijken en kernen</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {location.districts.map((district) => (
            <li
              key={district}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted-foreground"
            >
              {district}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted-foreground">{location.avgHousingStock}</p>
      </section>

      <section aria-labelledby="diensten-locatie-heading" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 id="diensten-locatie-heading" className="text-xl font-bold text-foreground">
          Onze diensten in {location.name}
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {offeredServices.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/diensten/${service.slug}`}
                className="flex h-full flex-col gap-1.5 border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary/40"
              >
                <span className="font-semibold text-foreground">{service.name}</span>
                <span className="text-sm text-muted-foreground">
                  Vanaf €{service.priceFrom} · {service.turnaroundTime}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {localReviews.length > 0 && (
        <section aria-labelledby="reviews-locatie-heading" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 id="reviews-locatie-heading" className="text-xl font-bold text-foreground">
            Klanten in {location.name}
          </h2>
          <div className="mt-4">
            <ReviewList reviews={localReviews} />
          </div>
        </section>
      )}
    </>
  );
}
