import { z } from "zod";

export const housingTypeSlugSchema = z.enum([
  "appartement",
  "tussenwoning",
  "vrijstaand",
]);
export type HousingTypeSlug = z.infer<typeof housingTypeSlugSchema>;

export const housingTypeSchema = z.object({
  slug: housingTypeSlugSchema,
  name: z.string(),
  icon: z.enum(["appartement", "tussenwoning", "vrijstaand"]),
  omschrijving: z.string(),
});
export type HousingType = z.infer<typeof housingTypeSchema>;

export const priceTierSchema = z.object({
  housingType: housingTypeSlugSchema,
  priceFrom: z.number().positive(),
  priceTo: z.number().positive(),
  urgentSurcharge: z.number().nonnegative(),
});
export type PriceTier = z.infer<typeof priceTierSchema>;

export const legalClaimSchema = z.object({
  text: z.string(),
  sourceLabel: z.string(),
  sourceUrl: z.string().url(),
  lastUpdated: z.string(), // ISO date, e.g. "2026-07-01"
});
export type LegalClaim = z.infer<typeof legalClaimSchema>;

export const faqItemSchema = z.object({
  slug: z.string(),
  question: z.string(),
  answer: z.string(),
});
export type FaqItem = z.infer<typeof faqItemSchema>;

export const reviewSchema = z.object({
  author: z.string(),
  rating: z.number().min(1).max(5),
  date: z.string(), // ISO date
  text: z.string(),
  source: z.literal("google"),
  locationSlug: z.string().optional(),
});
export type Review = z.infer<typeof reviewSchema>;

export const certificationSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  issuer: z.string(),
});
export type Certification = z.infer<typeof certificationSchema>;

export const statSchema = z.object({
  value: z.string(),
  label: z.string(),
});
export type Stat = z.infer<typeof statSchema>;

export const howItWorksStepSchema = z.object({
  step: z.number().int().positive(),
  title: z.string(),
  description: z.string(),
  icon: z.enum(["calendar", "home-check", "file-check", "send"]),
});
export type HowItWorksStep = z.infer<typeof howItWorksStepSchema>;

export const serviceCategorySchema = z.enum(["energielabel", "keuring", "combi"]);
export type ServiceCategory = z.infer<typeof serviceCategorySchema>;

export const serviceSchema = z.object({
  slug: z.string(),
  name: z.string(),
  category: serviceCategorySchema,
  shortDescription: z.string(),
  description: z.array(z.string()), // paragraphs
  priceFrom: z.number().positive(),
  turnaroundTime: z.string(),
  applicableHousingTypes: z.array(housingTypeSlugSchema).min(1),
  pricingTable: z.array(priceTierSchema).min(1),
  faqSlugs: z.array(z.string()),
  legalClaims: z.array(legalClaimSchema),
  certificationSlugs: z.array(z.string()),
  relatedServiceSlugs: z.array(z.string()),
  reportContents: z.array(z.string()), // "wat zit er in het rapport" bullets
});
export type Service = z.infer<typeof serviceSchema>;

export const locationTypeSchema = z.enum(["stad", "gemeente", "wijk"]);

export const locationSchema = z.object({
  slug: z.string(),
  name: z.string(),
  type: locationTypeSchema,
  parentSlug: z.string().optional(),
  districts: z.array(z.string()),
  avgHousingStock: z.string(),
  turnaroundTime: z.string(),
  localIntro: z.array(z.string()), // paragraphs, unique local content
  serviceSlugs: z.array(z.string()).min(1),
  geo: z.object({ lat: z.number(), lng: z.number() }),
});
export type Location = z.infer<typeof locationSchema>;

export const companyInfoSchema = z.object({
  name: z.string(),
  legalName: z.string(),
  phone: z.string(),
  whatsapp: z.string(),
  email: z.string().email(),
  street: z.string(),
  postalCode: z.string(),
  city: z.string(),
  kvkNumber: z.string(),
  geo: z.object({ lat: z.number(), lng: z.number() }),
  openingHours: z.array(
    z.object({ days: z.string(), hours: z.string() })
  ),
  aggregateRating: z.object({
    ratingValue: z.number().min(1).max(5),
    reviewCount: z.number().int().positive(),
  }),
});
export type CompanyInfo = z.infer<typeof companyInfoSchema>;
