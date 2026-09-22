import React from "react";
import { BreadcrumbsSkeleton } from "@/shared/components/breadcrumbs-skeleton";
import { Skeleton } from "@/shared/ui/skeleton";

export const ProductDetailsSkeleton = () => {
  return (
    <section>
      {/* Breadcrumb */}
      <BreadcrumbsSkeleton />
      {/* pic & info container */}
      <div className="gap-y-8 lg:gap-x-16 grid lg:grid-cols-2 mt-6">
        {/* Image FIRST COL */}
        <div className="relative h-80 lg:h-full">
          <Skeleton className="rounded w-full h-full" />
        </div>
        {/* PRODUCT INFO SECOND COL */}
        <div>
          <div className="flex items-center gap-x-8">
            {/* h1 */}
            <Skeleton className="rounded w-2/3 h-9" />
            <div className="flex items-center gap-x-2">
              <Skeleton className="w-9 h-9" />
              <Skeleton className="w-9 h-9" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-1 mb-4 text-md">
            <Skeleton className="w-6 h-6" />
            <Skeleton className="w-1/5 h-6" />
          </div>
          {/* h4 */}
          <div className="mt-2">
            <Skeleton className="rounded w-1/8 h-7" />
          </div>
          <Skeleton className="mt-3 p-2 rounded w-20 h-10" />
          <div className="space-y-1 mt-6">
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
            <Skeleton className="w-full h-6" />
          </div>
          {/* <AddToCart productId={id} /> */}
          <Skeleton className="mt-8 w-24 h-9" />
        </div>
      </div>
    </section>
  );
};
