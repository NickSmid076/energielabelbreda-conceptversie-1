import { createDirectus, rest, staticToken } from "@directus/sdk";
import type { DirectusSchema } from "./schema";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function createConfiguredDirectus() {
  return createDirectus<DirectusSchema>(requireEnv("DIRECTUS_URL"))
    .with(staticToken(requireEnv("DIRECTUS_TOKEN")))
    .with(rest());
}

let directus: ReturnType<typeof createConfiguredDirectus> | null = null;

export function getDirectus() {
  if (directus) return directus;

  directus = createConfiguredDirectus();

  return directus;
}
