import { companyInfoSchema, type CompanyInfo } from "@/types/content";

export const company: CompanyInfo = companyInfoSchema.parse({
  name: "Energielabel Breda",
  legalName: "Energielabel Breda B.V.",
  phone: "076 - 204 00 10",
  whatsapp: "06 - 12 34 56 78",
  email: "info@energielabel-breda.nl",
  street: "Stationslaan 12",
  postalCode: "4815 GW",
  city: "Breda",
  kvkNumber: "12345678",
  geo: { lat: 51.5719, lng: 4.7683 },
  openingHours: [
    { days: "Maandag t/m vrijdag", hours: "08:00 – 18:00" },
    { days: "Zaterdag", hours: "09:00 – 13:00 (op afspraak)" },
  ],
  aggregateRating: {
    ratingValue: 4.8,
    reviewCount: 312,
  },
} satisfies CompanyInfo);
