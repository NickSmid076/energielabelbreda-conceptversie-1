import { Eyebrow } from "@/components/marketing/eyebrow";
import { howItWorksSteps } from "@/data/how-it-works-steps";

export function HowItWorks() {
  return (
    <section aria-labelledby="hoe-het-werkt-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Eyebrow>Zo werkt het</Eyebrow>
      <h2 id="hoe-het-werkt-heading" className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
        In vier stappen naar uw document
      </h2>
      <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {howItWorksSteps.map((step) => (
          <li key={step.step} className="flex flex-col gap-2 border border-border p-6">
            <span className="font-heading text-3xl font-semibold text-accent">
              {String(step.step).padStart(2, "0")}
            </span>
            <p className="mt-2 font-semibold text-foreground">{step.title}</p>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
