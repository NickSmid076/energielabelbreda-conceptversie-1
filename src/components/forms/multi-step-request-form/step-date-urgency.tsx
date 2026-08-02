"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { RadioCardGroup } from "@/components/ui/radio-card-group";
import type { AanvraagFormData } from "./schema";

function getTomorrowIso() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export function StepDateUrgency() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<AanvraagFormData>();

  return (
    <div className="flex flex-col gap-6">
      <Input
        label="Gewenste datum"
        type="date"
        min={getTomorrowIso()}
        error={errors.datum?.message}
        {...register("datum")}
      />
      <Controller
        control={control}
        name="spoed"
        render={({ field }) => (
          <RadioCardGroup
            name="spoed"
            legend="Betreft dit een spoedaanvraag?"
            value={field.value}
            onChange={field.onChange}
            error={errors.spoed?.message}
            options={[
              {
                value: "nee",
                label: "Nee, reguliere planning",
                description: "Meestal binnen enkele werkdagen",
              },
              {
                value: "ja",
                label: "Ja, spoedaanvraag",
                description: "Vaak binnen 24 uur, tegen meerprijs",
              },
            ]}
          />
        )}
      />
    </div>
  );
}
