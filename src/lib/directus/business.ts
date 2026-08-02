import { readItem } from "@directus/sdk";
import { getDirectus } from "./client";
import type { Business } from "./schema";

let cachedBusiness: Business | null = null;

/**
 * Resolves this site's own row in the shared `businesses` collection, via
 * DIRECTUS_BUSINESS_ID. Written generically so business #2/#3 reuse this
 * file unmodified — only their env var value differs.
 */
export async function getCurrentBusiness(): Promise<Business> {
  if (cachedBusiness) return cachedBusiness;

  const businessId = process.env.DIRECTUS_BUSINESS_ID;
  if (!businessId) throw new Error("Missing required environment variable: DIRECTUS_BUSINESS_ID");

  const business = await getDirectus().request(readItem("businesses", businessId));
  cachedBusiness = business;
  return business;
}
