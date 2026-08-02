export function toTelHref(nlPhone: string): string {
  return `tel:${nlPhone.replace(/\D/g, "")}`;
}

export function toWhatsAppHref(nlPhone: string): string {
  const digits = nlPhone.replace(/\D/g, "");
  const international = digits.startsWith("0") ? `31${digits.slice(1)}` : digits;
  return `https://wa.me/${international}`;
}
