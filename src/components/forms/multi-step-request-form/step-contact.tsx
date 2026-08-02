"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import type { AanvraagFormData } from "./schema";

export function StepContact() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AanvraagFormData>();

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Volledige naam"
        autoComplete="name"
        error={errors.naam?.message}
        {...register("naam")}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="E-mailadres"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Telefoonnummer"
          type="tel"
          autoComplete="tel"
          error={errors.telefoon?.message}
          {...register("telefoon")}
        />
      </div>
    </div>
  );
}
