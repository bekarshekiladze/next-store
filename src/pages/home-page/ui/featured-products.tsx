import React, { Suspense } from "react";
import { fetchFeaturedProducts } from "@/entities/product";
import { EmptyList } from "@/shared/components/empty-list";
import { SectionTitle } from "@/shared/components/section-title";
import { ProductsGrid, ProductsGridSkeleton } from "@/widgets/products";

export const FeaturedProducts = async () => {
  return (
    <section className="pt-24">
      <SectionTitle text="featured products" />
      <Suspense fallback={<ProductsGridSkeleton count={3} />}>
        <FeaturedProductsGrid />
      </Suspense>
    </section>
  );
};

export const FeaturedProductsGrid = async () => {
  const products = await fetchFeaturedProducts();
  if (products.length === 0) {
    return <EmptyList />;
  }
  return <ProductsGrid products={products} />;
};
