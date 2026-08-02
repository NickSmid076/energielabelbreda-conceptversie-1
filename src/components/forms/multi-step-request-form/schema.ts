import { z } from "zod";
import { housingTypeSlugSchema } from "@/types/content";

export const aanvraagSchema = z.object({
  postcode: z
    .string()
    .regex(/^[1-9][0-9]{3}\s?[A-Za-z]{2}$/, "Voer een geldige postcode in, bijvoorbeeld 4811 XX"),
  huisnummer: z.string().min(1, "Vul een huisnummer in"),
  woningtype: housingTypeSlugSchema,
  dienstSlug: z.string().min(1, "Kies een dienst"),
  spoed: z.enum(["nee", "ja"]),
  datum: z.string().min(1, "Kies een gewenste datum"),
  naam: z.string().min(2, "Vul uw volledige naam in"),
  email: z.string().email("Voer een geldig e-mailadres in"),
  telefoon: z.string().min(8, "Voer een geldig telefoonnummer in"),
});

export type AanvraagFormData = z.infer<typeof aanvraagSchema>;

export const stepFieldGroups: (keyof AanvraagFormData)[][] = [
  ["postcode", "huisnummer"],
  ["woningtype"],
  ["dienstSlug"],
  ["datum", "spoed"],
  ["naam", "email", "telefoon"],
];

export const stepTitles = [
  "Adres",
  "Woningtype",
  "Dienst",
  "Datum",
  "Contactgegevens",
];
