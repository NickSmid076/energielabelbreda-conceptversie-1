"use client";

import { Controller, useFormContext } from "react-hook-form";
import { RadioCardGroup } from "@/components/ui/radio-card-group";
import { services } from "@/data/services";
import type { AanvraagFormData } from "./schema";

export function StepService() {
  const { control, formState: { errors } } = useFormContext<AanvraagFormData>();

  return (
    <Controller
      control={control}
      name="dienstSlug"
      render={({ field }) => (
        <RadioCardGroup
          name="dienstSlug"
          legend="Welke dienst heeft u nodig?"
          value={field.value}
          onChange={field.onChange}
          error={errors.dienstSlug?.message}
          options={services.map((service) => ({
            value: service.slug,
            label: service.name,
            description: `Vanaf €${service.priceFrom}`,
          }))}
        />
      )}
    />
  );
}
