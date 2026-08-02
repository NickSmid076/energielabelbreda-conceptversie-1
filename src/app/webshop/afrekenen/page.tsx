"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { RadioCardGroup } from "@/components/ui/radio-card-group";
import { useCart } from "@/components/webshop/cart-context";
import { DirectContactPanel } from "@/components/webshop/direct-contact-panel";
import { checkoutSchema, type CheckoutFormData } from "@/components/webshop/checkout-schema";

export default function AfrekenenPage() {
  const { items, subtotal, clear } = useCart();
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      postcode: "",
      huisnummer: "",
      naam: "",
      email: "",
      telefoon: "",
      betaalmethode: "ideal",
      items,
    },
  });

  async function onSubmit(data: CheckoutFormData) {
    setSubmitState("submitting");
    try {
      const response = await fetch("/api/bestelling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, items }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error("Bestelling kon niet worden verwerkt");
      setOrderNumber(result.orderNumber as string);
      setSubmitState("success");
      clear();
    } catch {
      setSubmitState("error");
    }
  }

  if (submitState === "success") {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="flex flex-col items-center gap-4 p-8 text-center">
          <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-success" />
          <p className="text-xl font-semibold text-foreground">Bestelling ontvangen</p>
          <p className="text-muted-foreground">
            Bedankt voor uw bestelling{orderNumber ? ` (${orderNumber})` : ""}. In een live
            omgeving wordt u nu doorgestuurd naar de beveiligde betaalomgeving. Voor nu nemen
            wij binnen enkele uren telefonisch contact met u op om de betaling en afspraak af
            te ronden.
          </p>
          <Link href="/webshop" className={buttonVariants({ variant: "outline" })}>
            Terug naar de webshop
          </Link>
        </Card>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-lg font-semibold text-foreground">Uw winkelwagen is leeg</p>
        <p className="mt-2 text-muted-foreground">
          Voeg eerst een dienst toe via de webshop voordat u kunt afrekenen.
        </p>
        <Link
          href="/webshop"
          className={buttonVariants({ variant: "primary", className: "mt-6 inline-flex" })}
        >
          Naar de webshop
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Afrekenen</h1>
      <p className="mt-2 text-muted-foreground">
        Nog één stap: vul uw gegevens in en rond uw bestelling direct af.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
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

            <Controller
              control={control}
              name="betaalmethode"
              render={({ field }) => (
                <RadioCardGroup
                  name="betaalmethode"
                  legend="Betaalmethode"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.betaalmethode?.message}
                  options={[
                    {
                      value: "ideal",
                      label: "iDEAL",
                      description: "Direct veilig betalen via uw eigen bank",
                    },
                    {
                      value: "creditcard",
                      label: "Creditcard",
                      description: "Visa en Mastercard",
                    },
                    {
                      value: "bankoverschrijving",
                      label: "Bankoverschrijving",
                      description: "Betaal na ontvangst van de factuur",
                    },
                  ]}
                />
              )}
            />

            {submitState === "error" && (
              <p role="alert" className="text-sm text-danger">
                Er ging iets mis bij het verwerken van uw bestelling. Probeer het opnieuw of
                neem direct contact op.
              </p>
            )}

            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={submitState === "submitting"}
            >
              {submitState === "submitting" && (
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              )}
              Bevestig en betaal · €{subtotal}
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="p-6">
            <p className="font-semibold text-foreground">Uw bestelling</p>
            <ul className="mt-4 flex flex-col gap-3">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    {item.serviceName} ({item.housingTypeName}
                    {item.spoed ? ", spoed" : ""})
                  </span>
                  <span className="shrink-0 font-medium text-foreground">€{item.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold text-foreground">
              <span>Totaal</span>
              <span>€{subtotal}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Inclusief btw</p>
          </Card>
          <DirectContactPanel />
        </div>
      </div>
    </section>
  );
}
