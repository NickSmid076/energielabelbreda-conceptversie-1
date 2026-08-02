import type { AanvraagFormData } from "@/components/forms/multi-step-request-form/schema";
import type { Business, Order } from "@/lib/directus/schema";

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

function wrap(business: Business, bodyHtml: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h1 style="font-size: 18px;">${business.name}</h1>
      ${bodyHtml}
      <p style="margin-top: 32px; font-size: 12px; color: #666;">${business.name}</p>
    </div>
  `.trim();
}

export function aanvraagBevestiging(data: AanvraagFormData, business: Business): EmailContent {
  const subject = `Uw aanvraag bij ${business.name} is ontvangen`;
  const text = `Beste ${data.naam},\n\nBedankt voor uw aanvraag. Wij nemen zo snel mogelijk contact met u op om de afspraak te bevestigen.\n\nAdres: ${data.postcode} ${data.huisnummer}\nGewenste datum: ${data.datum}\n\nMet vriendelijke groet,\n${business.name}`;
  const html = wrap(
    business,
    `<p>Beste ${data.naam},</p>
     <p>Bedankt voor uw aanvraag. Wij nemen zo snel mogelijk contact met u op om de afspraak te bevestigen.</p>
     <p><strong>Adres:</strong> ${data.postcode} ${data.huisnummer}<br>
        <strong>Gewenste datum:</strong> ${data.datum}</p>`
  );
  return { subject, html, text };
}

export function aanvraagNotificatie(data: AanvraagFormData, business: Business): EmailContent {
  const subject = `Nieuwe aanvraag: ${data.naam} (${data.postcode} ${data.huisnummer})`;
  const text = `Nieuwe aanvraag ontvangen.\n\nNaam: ${data.naam}\nE-mail: ${data.email}\nTelefoon: ${data.telefoon}\nAdres: ${data.postcode} ${data.huisnummer}\nWoningtype: ${data.woningtype}\nDienst: ${data.dienstSlug}\nSpoed: ${data.spoed}\nGewenste datum: ${data.datum}`;
  const html = wrap(
    business,
    `<p>Nieuwe aanvraag ontvangen.</p>
     <ul>
       <li><strong>Naam:</strong> ${data.naam}</li>
       <li><strong>E-mail:</strong> ${data.email}</li>
       <li><strong>Telefoon:</strong> ${data.telefoon}</li>
       <li><strong>Adres:</strong> ${data.postcode} ${data.huisnummer}</li>
       <li><strong>Woningtype:</strong> ${data.woningtype}</li>
       <li><strong>Dienst:</strong> ${data.dienstSlug}</li>
       <li><strong>Spoed:</strong> ${data.spoed}</li>
       <li><strong>Gewenste datum:</strong> ${data.datum}</li>
     </ul>`
  );
  return { subject, html, text };
}

export function bestellingBevestiging(order: Order, business: Business): EmailContent {
  const subject = `Bestelling ${order.order_number} ontvangen`;
  const text = `Beste ${order.klant_naam},\n\nWe hebben uw bestelling (${order.order_number}) ontvangen, ter waarde van €${order.bedrag}. Zodra de betaling is verwerkt, ontvangt u een bevestiging.\n\nMet vriendelijke groet,\n${business.name}`;
  const html = wrap(
    business,
    `<p>Beste ${order.klant_naam},</p>
     <p>We hebben uw bestelling (<strong>${order.order_number}</strong>) ontvangen, ter waarde van
        <strong>€${order.bedrag}</strong>. Zodra de betaling is verwerkt, ontvangt u een bevestiging.</p>`
  );
  return { subject, html, text };
}

export function betalingBevestigd(order: Order, business: Business): EmailContent {
  const subject = `Betaling ontvangen — bestelling ${order.order_number}`;
  const text = `Beste ${order.klant_naam},\n\nUw betaling voor bestelling ${order.order_number} (€${order.bedrag}) is ontvangen. Wij nemen contact met u op om de afspraak in te plannen.\n\nMet vriendelijke groet,\n${business.name}`;
  const html = wrap(
    business,
    `<p>Beste ${order.klant_naam},</p>
     <p>Uw betaling voor bestelling <strong>${order.order_number}</strong> (€${order.bedrag}) is ontvangen.
        Wij nemen contact met u op om de afspraak in te plannen.</p>`
  );
  return { subject, html, text };
}
