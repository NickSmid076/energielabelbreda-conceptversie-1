import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MultiStepRequestForm } from "@/components/forms/multi-step-request-form";

export const metadata: Metadata = {
  title: "Direct aanvragen",
  description:
    "Vraag in enkele stappen uw energielabel of bouwkundige keuring aan. Wij nemen na uw aanvraag snel contact op om de afspraak te bevestigen.",
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Direct aanvragen", href: "/aanvragen" },
];

export default function AanvragenPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
        Direct aanvragen
      </h1>
      <p className="mt-2 text-muted-foreground">
        Vul onderstaand formulier in en wij nemen zo snel mogelijk contact met u op om de
        afspraak te bevestigen.
      </p>
      <div className="mt-8">
        <MultiStepRequestForm />
      </div>
    </section>
  );
}
