import { Star } from "lucide-react";
import type { Review } from "@/types/content";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

export function ReviewCard({ review }: { review: Review }) {
  const formattedDate = new Date(review.date).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <figure className="flex h-full flex-col gap-4 border border-border bg-surface p-6">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary font-heading text-sm font-bold text-primary-foreground"
        >
          {getInitials(review.author)}
        </span>
        <figcaption>
          <p className="text-sm font-semibold text-foreground">{review.author}</p>
          <p className="text-xs text-muted-foreground">{formattedDate}</p>
        </figcaption>
      </div>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={
              index < review.rating
                ? "h-4 w-4 fill-warning text-warning"
                : "h-4 w-4 text-border"
            }
          />
        ))}
      </div>
      <blockquote className="flex-1 text-sm text-muted-foreground">
        &ldquo;{review.text}&rdquo;
      </blockquote>
    </figure>
  );
}
