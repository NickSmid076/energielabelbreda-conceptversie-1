import { cn } from "@/lib/cn";

export function StepIndicator({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <ol className="flex items-center gap-2" aria-label="Voortgang aanvraag">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCurrent = stepNumber === currentStep;
        const isComplete = stepNumber < currentStep;

        return (
          <li key={step} className="flex flex-1 items-center gap-2">
            <span
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                isCurrent && "bg-primary text-primary-foreground",
                isComplete && "bg-primary/20 text-primary",
                !isCurrent && !isComplete && "bg-surface-alt text-muted-foreground"
              )}
            >
              {stepNumber}
            </span>
            <span
              className={cn(
                "hidden text-xs font-medium sm:block",
                isCurrent ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {step}
            </span>
            {stepNumber < steps.length && (
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
