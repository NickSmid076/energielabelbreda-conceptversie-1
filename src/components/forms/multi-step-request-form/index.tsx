"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { aanvraagSchema, type AanvraagFormData } from "./schema";
import { useMultiStepForm } from "./use-multi-step-form";
import { FormProgress } from "./form-progress";
import { StepAddress } from "./step-address";
import { StepHousingType } from "./step-housing-type";
import { StepService } from "./step-service";
import { StepDateUrgency } from "./step-date-urgency";
import { StepContact } from "./step-contact";

export function MultiStepRequestForm({
  defaultServiceSlug,
}: {
  defaultServiceSlug?: string;
}) {
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );

  const methods = useForm<AanvraagFormData>({
    resolver: zodResolver(aanvraagSchema),
    mode: "onBlur",
    defaultValues: {
      postcode: "",
      huisnummer: "",
      woningtype: undefined,
      dienstSlug: defaultServiceSlug ?? "",
      spoed: "nee",
      datum: "",
      naam: "",
      email: "",
      telefoon: "",
    },
  });

  const { currentStep, isFirstStep, isLastStep, goNext, goBack } = useMultiStepForm(
    methods.trigger
  );

  async function onSubmit(data: AanvraagFormData) {
    setSubmitState("submitting");
    try {
      const response = await fetch("/api/aanvraag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Aanvraag kon niet worden verwerkt");
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  }

  if (submitState === "success") {
    return (
      <Card className="flex flex-col items-center gap-3 p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-success" />
        <p className="text-lg font-semibold text-foreground">Aanvraag verstuurd</p>
        <p className="text-sm text-muted-foreground">
          Bedankt voor uw aanvraag. U ontvangt binnen enkele minuten een bevestiging per
          e-mail, en wij nemen zo snel mogelijk contact met u op om de afspraak te
          bevestigen.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          noValidate
          aria-label="Aanvraagformulier energielabel of bouwkundige keuring"
        >
          <FormProgress currentStep={currentStep} />

          <div className="mt-6">
            {currentStep === 0 && <StepAddress />}
            {currentStep === 1 && <StepHousingType />}
            {currentStep === 2 && <StepService />}
            {currentStep === 3 && <StepDateUrgency />}
            {currentStep === 4 && <StepContact />}
          </div>

          {submitState === "error" && (
            <p role="alert" className="mt-4 text-sm text-danger">
              Er ging iets mis bij het versturen van uw aanvraag. Probeer het opnieuw of
              bel ons direct.
            </p>
          )}

          <div className="mt-8 flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={goBack}
              disabled={isFirstStep}
              className={isFirstStep ? "invisible" : undefined}
            >
              Vorige
            </Button>

            {isLastStep ? (
              <Button type="submit" variant="accent" disabled={submitState === "submitting"}>
                {submitState === "submitting" && (
                  <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                )}
                Aanvraag versturen
              </Button>
            ) : (
              <Button type="button" variant="primary" onClick={goNext}>
                Volgende
              </Button>
            )}
          </div>
        </form>
      </FormProvider>
    </Card>
  );
}
