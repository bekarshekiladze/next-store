import { Product } from "@prisma/client";
import React from "react";
import { ProductCard } from "@/entities/product";
import { FavoriteToggleButton } from "@/features/favorite-toggle";
type ProductsGridProps = {
  products: Product[];
};

export const ProductsGrid = ({ products }: ProductsGridProps) => {
  return (
    <div className="gap-4 grid md:grid-cols-2 lg:grid-cols-3 pt-12">
      {products.map((product) => {
        return (
          <ProductCard
            key={product.id}
            product={product}
            favoriteSlot={<FavoriteToggleButton productId={product.id} />}
          />
        );
      })}
    </div>
  );
};
