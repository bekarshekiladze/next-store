import React, { Suspense } from "react";
import { FeaturedProductsGrid } from "./featured-products-grid";
import { SectionTitle } from "@/shared/components/section-title";
import { ProductsGridSkeleton } from "@/widgets/products";
import { fetchFeaturedCount } from "@/entities/product";

export const FeaturedProducts = async () => {
  const featuredCount = await fetchFeaturedCount();

  return (
    <section className="pt-24">
      <SectionTitle text="featured products" />
      <Suspense fallback={<ProductsGridSkeleton count={featuredCount} />}>
        <FeaturedProductsGrid />
      </Suspense>
    </section>
  );
};
