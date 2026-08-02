"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/webshop/cart-context";
import { housingTypes } from "@/data/housing-types";
import type { HousingTypeSlug, Service } from "@/types/content";

export function ProductCard({ service }: { service: Service }) {
  const { addItem, hasItem } = useCart();
  const availableHousingTypes = housingTypes.filter((housingType) =>
    service.applicableHousingTypes.includes(housingType.slug)
  );
  const [housingTypeSlug, setHousingTypeSlug] = useState<HousingTypeSlug | "">(
    availableHousingTypes[0]?.slug ?? ""
  );
  const [spoed, setSpoed] = useState(false);

  const tier = service.pricingTable.find((t) => t.housingType === housingTypeSlug);
  const housingType = availableHousingTypes.find((h) => h.slug === housingTypeSlug);
  const price = tier ? tier.priceFrom + (spoed ? tier.urgentSurcharge : 0) : service.priceFrom;
  const itemId = `${service.slug}-${housingTypeSlug}-${spoed}`;
  const alreadyInCart = hasItem(itemId);

  function handleAdd() {
    if (!housingType || !tier) return;
    addItem({
      id: itemId,
      serviceSlug: service.slug,
      serviceName: service.name,
      housingType: housingType.slug,
      housingTypeName: housingType.name,
      spoed,
      price,
    });
  }

  return (
    <Card interactive className="flex flex-col gap-4 p-6">
      <div>
        <p className="font-semibold text-foreground">{service.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">{service.shortDescription}</p>
      </div>

      <Select
        label="Woningtype"
        value={housingTypeSlug}
        onChange={(event) => {
          setHousingTypeSlug(event.target.value as HousingTypeSlug);
          setSpoed(false);
        }}
      >
        {availableHousingTypes.map((h) => (
          <option key={h.slug} value={h.slug}>
            {h.name}
          </option>
        ))}
      </Select>

      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          checked={spoed}
          onChange={(event) => setSpoed(event.target.checked)}
          className="h-4 w-4 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-primary"
        />
        Spoedaanvraag {tier ? `(+€${tier.urgentSurcharge})` : ""}
      </label>

      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
        <p className="text-lg font-bold text-foreground">€{price}</p>
        <Button
          type="button"
          variant={alreadyInCart ? "outline" : "primary"}
          onClick={handleAdd}
          disabled={alreadyInCart}
        >
          {alreadyInCart ? (
            <>
              <Check aria-hidden="true" className="h-4 w-4" />
              In winkelwagen
            </>
          ) : (
            <>
              <Plus aria-hidden="true" className="h-4 w-4" />
              Toevoegen
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
