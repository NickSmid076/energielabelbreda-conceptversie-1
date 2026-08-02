"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import type { AanvraagFormData } from "./schema";

export function StepAddress() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AanvraagFormData>();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Input
        label="Postcode"
        placeholder="4811 XX"
        autoComplete="postal-code"
        error={errors.postcode?.message}
        {...register("postcode")}
      />
      <Input
        label="Huisnummer"
        placeholder="12"
        autoComplete="address-line1"
        error={errors.huisnummer?.message}
        {...register("huisnummer")}
      />
    </div>
  );
}
