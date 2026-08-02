import type { Metadata } from "next";
import type { Location, Service } from "@/types/content";
import { SITE_URL } from "@/lib/seo/site";

export function buildServiceMetadata(service: Service): Metadata {
  const title = `${service.name} | Vanaf €${service.priceFrom}`;
  const description = service.shortDescription;
  const url = `${SITE_URL}/diensten/${service.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, locale: "nl_NL", type: "website" },
  };
}

export function buildLocationMetadata(location: Location): Metadata {
  const title = `Energielabel & bouwkundige keuring in ${location.name}`;
  const description = `Energielabel en bouwkundige keuring aanvragen in ${location.name}. ${location.turnaroundTime}, vaste prijzen, erkende adviseurs.`;
  const url = `${SITE_URL}/locaties/${location.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, locale: "nl_NL", type: "website" },
  };
}
