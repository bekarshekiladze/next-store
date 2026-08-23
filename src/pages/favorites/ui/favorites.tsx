import React from "react";
import { fetchUserFavorites } from "@/entities/favorite";
import { SectionTitle } from "@/shared/components/section-title";
import { ProductsGrid } from "@/widgets/products";

export const Favorites = async () => {
  const favorites = await fetchUserFavorites();
  if (favorites.length === 0) {
    return <SectionTitle text={"You have no favorites yet."} />;
  }

  const products = favorites.map((favorite) => favorite.product);

  return (
    <div>
      <SectionTitle text={"Favorites"} />
      <ProductsGrid products={products} />
    </div>
  );
};
