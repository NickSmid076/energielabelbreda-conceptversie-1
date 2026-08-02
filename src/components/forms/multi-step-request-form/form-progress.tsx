import { StepIndicator } from "@/components/ui/step-indicator";
import { stepTitles } from "./schema";

export function FormProgress({ currentStep }: { currentStep: number }) {
  return <StepIndicator steps={stepTitles} currentStep={currentStep + 1} />;
}
