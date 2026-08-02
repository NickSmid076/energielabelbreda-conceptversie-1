export interface Business {
  id: string;
  name: string;
  domain: string;
  mollie_profile_id: string;
  notification_email: string;
}

export type OrderStatus =
  | "nieuw"
  | "in_behandeling"
  | "betaald"
  | "afgerond"
  | "mislukt"
  | "geannuleerd";

export interface Order {
  id: string;
  order_number: string;
  business: string;
  klant_naam: string;
  klant_email: string;
  klant_telefoon: string;
  postcode: string;
  huisnummer: string;
  items: unknown;
  bedrag: number;
  betaalmethode: "ideal" | "creditcard" | "bankoverschrijving";
  mollie_payment_id: string | null;
  status: OrderStatus;
  created_at: string;
}

export type AanvraagStatus = "nieuw" | "in_behandeling" | "afgerond";

export interface Aanvraag {
  id: string;
  business: string;
  postcode: string;
  huisnummer: string;
  woningtype: string;
  dienst_slug: string;
  spoed: boolean;
  datum: string;
  naam: string;
  email: string;
  telefoon: string;
  status: AanvraagStatus;
  created_at: string;
}

export interface DirectusSchema {
  businesses: Business[];
  orders: Order[];
  aanvragen: Aanvraag[];
}
