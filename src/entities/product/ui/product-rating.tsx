import { StarIcon } from "lucide-react";
import React from "react";
import { fetchProductRating } from "@/entities/review";

export const ProductRating = async ({ productId }: { productId: string }) => {
  const { rating, count } = await fetchProductRating(productId);

  const countValue = `(${count}) reviews`;

  return (
    <span className="flex items-center gap-1 mt-1 mb-4 text-md">
      <StarIcon className="w-3 h-3" />
      {rating} {countValue}
    </span>
  );
};
