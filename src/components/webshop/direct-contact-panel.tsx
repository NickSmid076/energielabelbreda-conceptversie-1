import { MessageCircle, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/data/company";
import { toTelHref, toWhatsAppHref } from "@/lib/phone";

export function DirectContactPanel() {
  return (
    <div className="flex flex-col gap-4 border border-border bg-surface-alt p-6">
      <div>
        <p className="font-semibold text-foreground">Liever direct contact?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Geen zin om online te bestellen? Bel of app ons — wij plannen de afspraak dan
          telefonisch in en regelen de betaling samen met u.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={toTelHref(company.phone)}
          className={buttonVariants({ variant: "primary", className: "flex-1" })}
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          Bel {company.phone}
        </a>
        <a
          href={toWhatsAppHref(company.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline", className: "flex-1" })}
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
