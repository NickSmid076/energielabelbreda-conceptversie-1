import { housingTypeSchema, type HousingType } from "@/types/content";
import { z } from "zod";

export const housingTypes: HousingType[] = z.array(housingTypeSchema).parse([
  {
    slug: "appartement",
    name: "Appartement",
    icon: "appartement",
    omschrijving: "Van studio tot penthouse, inclusief portiek- en galerijwoningen.",
  },
  {
    slug: "tussenwoning",
    name: "Tussen- of hoekwoning",
    icon: "tussenwoning",
    omschrijving: "Rijtjeswoningen en hoekwoningen, de meest voorkomende woningvorm in Breda.",
  },
  {
    slug: "vrijstaand",
    name: "Vrijstaande woning",
    icon: "vrijstaand",
    omschrijving: "Vrijstaande woningen en twee-onder-een-kapwoningen.",
  },
] satisfies HousingType[]);

export function getHousingType(slug: string): HousingType | undefined {
  return housingTypes.find((h) => h.slug === slug);
}
