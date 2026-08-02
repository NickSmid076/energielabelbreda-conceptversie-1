"use client";

import { useState } from "react";
import type { UseFormTrigger } from "react-hook-form";
import { stepFieldGroups } from "./schema";
import type { AanvraagFormData } from "./schema";

export function useMultiStepForm(trigger: UseFormTrigger<AanvraagFormData>) {
  const [currentStep, setCurrentStep] = useState(0);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === stepFieldGroups.length - 1;

  async function goNext() {
    const fields = stepFieldGroups[currentStep];
    const isValid = await trigger(fields);
    if (!isValid) return false;
    setCurrentStep((step) => Math.min(step + 1, stepFieldGroups.length - 1));
    return true;
  }

  function goBack() {
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  return { currentStep, isFirstStep, isLastStep, goNext, goBack };
}
