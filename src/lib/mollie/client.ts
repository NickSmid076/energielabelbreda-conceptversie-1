import { createMollieClient, type Payment } from "@mollie/api-client";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

let client: ReturnType<typeof createMollieClient> | null = null;

function getClient() {
  if (client) return client;
  client = createMollieClient({ apiKey: requireEnv("MOLLIE_API_KEY") });
  return client;
}

export interface CreatePaymentInput {
  amount: string; // decimal string, e.g. "445.00"
  description: string;
  redirectUrl: string;
  webhookUrl: string;
  metadata: { orderId: string; orderNumber: string };
}

/**
 * Thin wrapper around the Mollie SDK. Kept deliberately thin: if the SDK
 * ever proves incompatible with the Cloudflare Workers runtime, only this
 * file needs to change to call Mollie's plain REST API via fetch instead —
 * call sites (createPayment/getPayment) stay the same.
 */
export async function createPayment(input: CreatePaymentInput): Promise<Payment> {
  return getClient().payments.create({
    amount: { currency: "EUR", value: input.amount },
    description: input.description,
    redirectUrl: input.redirectUrl,
    webhookUrl: input.webhookUrl,
    metadata: input.metadata,
  });
}

export async function getPayment(paymentId: string): Promise<Payment> {
  return getClient().payments.get(paymentId);
}
