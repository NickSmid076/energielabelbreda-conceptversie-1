import { createDirectus, rest, staticToken } from "@directus/sdk";
import type { DirectusSchema } from "./schema";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const directus = createDirectus<DirectusSchema>(requireEnv("DIRECTUS_URL"))
  .with(staticToken(requireEnv("DIRECTUS_TOKEN")))
  .with(rest());
