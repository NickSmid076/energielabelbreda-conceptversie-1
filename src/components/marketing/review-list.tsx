import { ReviewCard } from "@/components/marketing/review-card";
import type { Review } from "@/types/content";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review) => (
        <ReviewCard key={`${review.author}-${review.date}`} review={review} />
      ))}
    </div>
  );
}
