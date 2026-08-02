import { getService } from "@/data/services";
import type { CartItem } from "@/types/cart";
import type { HousingTypeSlug } from "@/types/content";

/**
 * Re-derives each cart item's price from the known service catalog rather
 * than trusting the client-supplied `item.price` verbatim — nothing stops a
 * manipulated cart payload from underpaying otherwise. Throws if a cart item
 * references a service/housing-type combination that doesn't exist.
 */
export function verifyCartPricing(items: CartItem[]): { items: CartItem[]; bedrag: number } {
  const verifiedItems = items.map((item) => {
    const service = getService(item.serviceSlug);
    if (!service) throw new Error(`Onbekende dienst in winkelwagen: ${item.serviceSlug}`);

    const tier = service.pricingTable.find(
      (t) => t.housingType === (item.housingType as HousingTypeSlug)
    );
    if (!tier) {
      throw new Error(
        `Onbekend woningtype voor dienst ${item.serviceSlug}: ${item.housingType}`
      );
    }

    const price = tier.priceFrom + (item.spoed ? tier.urgentSurcharge : 0);
    return { ...item, price };
  });

  const bedrag = verifiedItems.reduce((sum, item) => sum + item.price, 0);
  return { items: verifiedItems, bedrag };
}
