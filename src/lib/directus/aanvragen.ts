import { createItem } from "@directus/sdk";
import { getDirectus } from "./client";
import type { Aanvraag } from "./schema";
import type { AanvraagFormData } from "@/components/forms/multi-step-request-form/schema";

export async function createAanvraag(
  data: AanvraagFormData,
  businessId: string
): Promise<Aanvraag> {
  return getDirectus().request(
    createItem("aanvragen", {
      business: businessId,
      postcode: data.postcode,
      huisnummer: data.huisnummer,
      woningtype: data.woningtype,
      dienst_slug: data.dienstSlug,
      spoed: data.spoed === "ja",
      datum: data.datum,
      naam: data.naam,
      email: data.email,
      telefoon: data.telefoon,
      status: "nieuw",
    })
  );
}
