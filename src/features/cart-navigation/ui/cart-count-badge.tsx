import React from "react";
import { CART_BADGE_SHAPE_CLASS } from "../config/constants";
import { fetchNumItemsInCart } from "@/entities/cart/api";
import { cn } from "@/shared/utils";

export const CartCountBadge = async () => {
  const numItemsInCart = await fetchNumItemsInCart();
  return (
    <span
      className={cn(
        "flex justify-center items-center bg-primary text-white text-xs",
        CART_BADGE_SHAPE_CLASS,
      )}
    >
      {numItemsInCart}
    </span>
  );
};
