import { certificationSchema, type Certification } from "@/types/content";
import { z } from "zod";

export const certifications: Certification[] = z.array(certificationSchema).parse([
  {
    slug: "brl9500",
    name: "BRL9500-gecertificeerd",
    description:
      "Verplichte certificering om officiële energielabels te mogen afgeven, onder onafhankelijk toezicht.",
    issuer: "Kiwa",
  },
  {
    slug: "centraal-register-techniek",
    name: "Centraal Register Techniek",
    description: "Onze adviseurs staan geregistreerd als erkend energieadviseur.",
    issuer: "Centraal Register Techniek",
  },
  {
    slug: "vakkundig-gekeurd",
    name: "Vakkundig Gekeurd",
    description: "Keurmerk voor bouwkundige keuringen volgens de NTA 8060-norm.",
    issuer: "Brancheorganisatie bouwkundige keuringen",
  },
] satisfies Certification[]);

export function getCertification(slug: string): Certification | undefined {
  return certifications.find((c) => c.slug === slug);
}
