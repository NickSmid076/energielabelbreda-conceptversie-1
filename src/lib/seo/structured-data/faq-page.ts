import type { FaqItem } from "@/types/content";

export function buildFaqPageSchema(faqItems: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
