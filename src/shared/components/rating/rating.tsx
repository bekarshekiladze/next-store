import { Star } from "lucide-react";
import React from "react";

export const Rating = ({ rating }: { rating: number }) => {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1 <= rating);
  return (
    <div className="flex items-center gap-x-1">
      {stars.map((isFilled, i) => {
        const className = `w-3 h-3 ${isFilled ? "text-primary fill-current" : "text-grey-400"}`;

        return <Star key={i} className={className} />;
      })}
    </div>
  );
};
