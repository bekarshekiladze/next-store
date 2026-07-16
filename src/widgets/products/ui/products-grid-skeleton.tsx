import React from "react";
import { ProductCardSkeleton } from "@/entities/product";

type ProductsGridSkeletonProps = {
  count?: number;
};

export const ProductsGridSkeleton = ({ count = 3 }: ProductsGridSkeletonProps) => {
  return (
    <div className="gap-4 grid md:grid-cols-2 lg:grid-cols-3 pt-12">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};
