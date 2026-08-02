"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Building, Building2, Home } from "lucide-react";
import { RadioCardGroup } from "@/components/ui/radio-card-group";
import { housingTypes } from "@/data/housing-types";
import type { AanvraagFormData } from "./schema";

const iconMap = {
  appartement: <Building2 className="h-6 w-6" />,
  tussenwoning: <Building className="h-6 w-6" />,
  vrijstaand: <Home className="h-6 w-6" />,
};

export function StepHousingType() {
  const { control, formState: { errors } } = useFormContext<AanvraagFormData>();

  return (
    <Controller
      control={control}
      name="woningtype"
      render={({ field }) => (
        <RadioCardGroup
          name="woningtype"
          legend="Wat voor woning betreft het?"
          value={field.value}
          onChange={field.onChange}
          error={errors.woningtype?.message}
          options={housingTypes.map((type) => ({
            value: type.slug,
            label: type.name,
            description: type.omschrijving,
            icon: iconMap[type.icon],
          }))}
        />
      )}
    />
  );
}
