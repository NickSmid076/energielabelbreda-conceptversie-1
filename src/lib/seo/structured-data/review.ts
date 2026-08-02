import type { CompanyInfo, Review } from "@/types/content";
import { SITE_URL } from "@/lib/seo/site";

export function buildAggregateRatingSchema(company: CompanyInfo) {
  return {
    "@type": "AggregateRating",
    itemReviewed: { "@id": `${SITE_URL}/#organization` },
    ratingValue: company.aggregateRating.ratingValue,
    reviewCount: company.aggregateRating.reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

export function buildReviewsSchema(reviews: Review[]) {
  return reviews.map((review) => ({
    "@type": "Review",
    author: { "@type": "Person", name: review.author },
    datePublished: review.date,
    reviewBody: review.text,
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
  }));
}
