import React from "react";
import { ReviewCardSkeleton } from "@/entities/review/ui/review-card-skeleton";

export default function loading() {
  return (
    <div className="gap-8 grid md:grid-cols-2 mt-4">
      <ReviewCardSkeleton />
      <ReviewCardSkeleton />
      <ReviewCardSkeleton />
    </div>
  );
}
