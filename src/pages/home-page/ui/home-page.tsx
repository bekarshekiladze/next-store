import React, { Suspense } from "react";
import { Hero } from "./hero";
import { FeaturedProducts } from "./featured-products";
import { ProductsGridSkeleton } from "@/widgets/products";

export const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  );
};
