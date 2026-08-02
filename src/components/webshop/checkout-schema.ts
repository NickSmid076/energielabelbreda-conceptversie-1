import { z } from "zod";
import { cartItemSchema } from "@/types/cart";

export const checkoutSchema = z.object({
  postcode: z
    .string()
    .regex(/^[1-9][0-9]{3}\s?[A-Za-z]{2}$/, "Voer een geldige postcode in, bijvoorbeeld 4811 XX"),
  huisnummer: z.string().min(1, "Vul een huisnummer in"),
  naam: z.string().min(2, "Vul uw volledige naam in"),
  email: z.string().email("Voer een geldig e-mailadres in"),
  telefoon: z.string().min(8, "Voer een geldig telefoonnummer in"),
  betaalmethode: z.enum(["ideal", "creditcard", "bankoverschrijving"]),
  items: z.array(cartItemSchema).min(1, "Uw winkelwagen is leeg"),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
