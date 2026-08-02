import { getHousingType } from "@/data/housing-types";
import type { PriceTier } from "@/types/content";

export function PricingTable({ pricingTable }: { pricingTable: PriceTier[] }) {
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-alt">
            <th scope="col" className="px-5 py-3 font-semibold text-foreground">
              Woningtype
            </th>
            <th scope="col" className="px-5 py-3 font-semibold text-foreground">
              Prijs
            </th>
            <th scope="col" className="px-5 py-3 font-semibold text-foreground">
              Spoedtoeslag
            </th>
          </tr>
        </thead>
        <tbody>
          {pricingTable.map((tier) => {
            const housingType = getHousingType(tier.housingType);
            return (
              <tr key={tier.housingType} className="border-b border-border last:border-0">
                <td className="px-5 py-4 font-medium text-foreground">
                  {housingType?.name ?? tier.housingType}
                </td>
                <td className="px-5 py-4 font-semibold text-foreground">
                  €{tier.priceFrom} – €{tier.priceTo}
                </td>
                <td className="px-5 py-4 text-muted-foreground">+ €{tier.urgentSurcharge}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="border-t border-border bg-surface-alt px-5 py-3 text-xs text-muted-foreground">
        Alle prijzen zijn indicatief en inclusief btw. De definitieve prijs hangt af van de
        exacte oppervlakte van uw woning.
      </p>
    </div>
  );
}
