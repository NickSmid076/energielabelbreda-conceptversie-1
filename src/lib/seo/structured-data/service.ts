import type { CompanyInfo, Service } from "@/types/content";
import { SITE_URL } from "@/lib/seo/site";

export function buildServiceSchema(service: Service, company: CompanyInfo) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/diensten/${service.slug}#service`,
    name: service.name,
    description: service.shortDescription,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: company.city },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: service.priceFrom,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: service.priceFrom,
        priceCurrency: "EUR",
      },
    },
  };
}
