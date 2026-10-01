import React from "react";
import { Card } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

const CART_ITEM_NUM = 2;

export const CartItemsSkeleton = ({
  count = CART_ITEM_NUM,
}: {
  count?: number;
}) => {
  const cartItemsArrMock = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div className="space-y-8">
      {cartItemsArrMock.map((_, i) => {
        return (
          <Card
            key={i}
            className="flex md:flex-row flex-col flex-wrap gap-x-4 gap-y-4 p-6 mp-8"
          >
            {/* *image */}
            <Skeleton className="w-full sm:w-32 h-36 sm:h-32" />
            {/* *info */}
            <div className="sm:w-48">
              <Skeleton className="w-full max-w-48 h-6" />
              <Skeleton className="mt-2 w-full max-w-40 h-4" />
            </div>
            {/* actions */}
            <div className="space-y-6 md:ml-8">
              <div className="space-y-2">
                <Skeleton className="w-20 h-5" />
                <Skeleton className="w-full max-w-[100px] h-9" />
              </div>
              <Skeleton className="w-full max-w-16 h-8" />
            </div>
            {/* price */}
            <Skeleton className="md:ml-auto w-16 h-6" />
          </Card>
        );
      })}
    </div>
  );
};
