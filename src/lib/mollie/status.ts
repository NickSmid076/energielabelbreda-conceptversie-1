import type { PaymentStatus } from "@mollie/api-client";
import type { OrderStatus } from "@/lib/directus/schema";

/** Maps a Mollie payment status to this platform's Directus order status. */
export function mapMollieStatusToOrderStatus(mollieStatus: PaymentStatus): OrderStatus {
  switch (mollieStatus) {
    case "paid":
      return "betaald";
    case "canceled":
    case "expired":
      return "geannuleerd";
    case "failed":
      return "mislukt";
    case "open":
    case "pending":
    case "authorized":
    default:
      return "in_behandeling";
  }
}
