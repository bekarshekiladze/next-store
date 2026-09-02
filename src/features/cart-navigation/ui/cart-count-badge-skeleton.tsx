import React from "react";
import { CART_BADGE_SHAPE_CLASS } from "../config/constants";
import { Skeleton } from "@/shared/ui/skeleton";

export const CartButtonSkeleton = () => {
  return <Skeleton className={CART_BADGE_SHAPE_CLASS} />;
};
