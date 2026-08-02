import { statSchema, type Stat } from "@/types/content";
import { company } from "@/data/company";
import { z } from "zod";

export const heroStats: Stat[] = z.array(statSchema).parse([
  {
    value: company.aggregateRating.ratingValue.toLocaleString("nl-NL", {
      minimumFractionDigits: 1,
    }),
    label: "Google-beoordeling",
  },
  { value: `${company.aggregateRating.reviewCount}+`, label: "Reviews" },
  { value: "10+", label: "Jaar ervaring" },
  { value: "24u", label: "Snelste levering" },
] satisfies Stat[]);
