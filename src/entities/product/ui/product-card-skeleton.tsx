import React from "react";
import { Card, CardContent } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

export const ProductCardSkeleton = () => {
  return (
    <Card>
      <CardContent className="p-4">
        <Skeleton className="w-full h-48" />
        <Skeleton className="mt-4 w-3/4 h-4" />
        <Skeleton className="mt-4 w-1/4 h-4" />
      </CardContent>
    </Card>
  );
};
