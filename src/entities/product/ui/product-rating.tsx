import { StarIcon } from "lucide-react";
import React from "react";

export const ProductRating = ({ productId }: { productId: string }) => {
  // temp
  const rating = 4.2;
  const count = 25;

  const countValue = `(${count}) reviews`;

  return (
    <span className="flex items-center gap-1 mt-1 mb-4 text-md">
      <StarIcon className="w-3 h-3" />
      {rating} {countValue}
    </span>
  );
};
