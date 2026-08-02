import type { CompanyInfo, Location } from "@/types/content";
import { SITE_URL } from "@/lib/seo/site";

export function buildLocalBusinessSchema(
  company: CompanyInfo,
  location?: Location
) {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: SITE_URL,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postalCode,
      addressLocality: location?.name ?? company.city,
      addressCountry: "NL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location?.geo.lat ?? company.geo.lat,
      longitude: location?.geo.lng ?? company.geo.lng,
    },
    areaServed: location
      ? { "@type": "City", name: location.name }
      : { "@type": "City", name: company.city },
    openingHoursSpecification: company.openingHours.map((oh) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: oh.days,
      opens: oh.hours,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: company.aggregateRating.ratingValue,
      reviewCount: company.aggregateRating.reviewCount,
    },
  };
}
