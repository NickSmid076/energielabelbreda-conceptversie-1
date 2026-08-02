import type { Metadata } from "next";
import { ProductCard } from "@/components/webshop/product-card";
import { DirectContactPanel } from "@/components/webshop/direct-contact-panel";
import { TrustBar } from "@/components/marketing/trust-bar";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { CertificationBadges } from "@/components/marketing/certification-badges";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Webshop — direct bestellen",
  description:
    "Bestel uw energielabel of bouwkundige keuring direct online, kies uw woningtype en reken in één stap af. Liever geen online bestelling? Bel of app ons direct.",
};

export default function WebshopPage() {
  return (
    <>
      <section className="border-b border-border bg-surface-alt">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Eyebrow>Direct bestellen</Eyebrow>
          <TrustBar />
          <h1 className="mt-1 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Bestel direct online
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Kies uw dienst en woningtype, reken in één stap af, en wij plannen de afspraak
            in. Liever geen online bestelling? Bel of app ons — dat kan net zo snel.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <ProductCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <DirectContactPanel />
            <div>
              <p className="mb-3 text-sm font-semibold text-foreground">
                Erkend en gecertificeerd
              </p>
              <CertificationBadges />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
