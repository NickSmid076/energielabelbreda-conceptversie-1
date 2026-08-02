import { Star } from "lucide-react";
import { company } from "@/data/company";

export function TrustBar() {
  const { ratingValue, reviewCount } = company.aggregateRating;

  return (
    <div className="inline-flex items-center gap-2 border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground">
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={
              index < Math.round(ratingValue)
                ? "h-4 w-4 fill-warning text-warning"
                : "h-4 w-4 text-border"
            }
          />
        ))}
      </span>
      <span>
        {ratingValue.toLocaleString("nl-NL", { minimumFractionDigits: 1 })} ·{" "}
        {reviewCount.toLocaleString("nl-NL")} Google-reviews
      </span>
    </div>
  );
}
