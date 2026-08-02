import { Scale } from "lucide-react";
import type { LegalClaim } from "@/types/content";

export function LegalClaims({ claims }: { claims: LegalClaim[] }) {
  if (claims.length === 0) return null;

  return (
    <div className="border border-border bg-surface-alt p-6">
      <div className="flex items-center gap-2">
        <Scale aria-hidden="true" className="h-5 w-5 text-primary" />
        <p className="font-semibold text-foreground">Wat zegt de wet?</p>
      </div>
      <ul className="mt-4 flex flex-col gap-4">
        {claims.map((claim) => {
          const lastUpdated = new Date(claim.lastUpdated).toLocaleDateString("nl-NL", {
            day: "numeric",
            month: "long",
            year: "numeric",
          });
          return (
            <li key={claim.text} className="text-sm text-muted-foreground">
              <p>{claim.text}</p>
              <p className="mt-1 text-xs">
                Bron:{" "}
                <a
                  href={claim.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  {claim.sourceLabel}
                </a>{" "}
                · Laatst bijgewerkt op {lastUpdated}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
