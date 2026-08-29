import React from "react";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

export const ReviewCardSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center">
          <Skeleton className="rounded-full w-12 h-12" />
          <div className="ml-4">
            <Skeleton className="mb-2 w-[150px] h-4" />
            <Skeleton className="w-[150px] h-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Skeleton className="w-full h-5" />
      </CardContent>
    </Card>
  );
};
