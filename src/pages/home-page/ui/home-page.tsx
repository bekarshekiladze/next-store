import React, { Suspense } from "react";
import { Hero } from "./hero";
import { FeaturedProducts } from "./featured-products";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export const HomePage = () => {
  return (
    <>
      <Hero />
      <Suspense fallback={<LoadingSpinner />}>
        <FeaturedProducts />
      </Suspense>
    </>
  );
};
