import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/data/company";
import { toTelHref } from "@/lib/phone";

export function StickyCtaBar() {
  return (
    <div className="sticky bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <a
          href={toTelHref(company.phone)}
          aria-label={`Bel ${company.name} op ${company.phone}`}
          className={buttonVariants({ variant: "outline", className: "flex-none px-3" })}
        >
          <Phone aria-hidden="true" className="h-5 w-5" />
        </a>
        <Link
          href="/aanvragen"
          className={buttonVariants({ variant: "accent", className: "flex-1" })}
        >
          Direct aanvragen
        </Link>
      </div>
    </div>
  );
}
