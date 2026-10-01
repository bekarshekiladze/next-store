import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React, { Suspense } from "react";
import { CartSkeleton } from "./cart-skeleton/cart-skeleton";
import { CartSummary } from "./cart-summary";
import { CartContent } from "./cart-content";
import {
  fetchCartItemsCount,
  fetchOrCreateCart,
  updateCartTotals,
} from "@/entities/cart/api";
import { SectionTitle } from "@/shared/components/section-title";

export const Cart = async () => {
  const { userId } = auth();
  if (!userId) {
    redirect("/");
  }

  // Cheap count first, so an empty cart never flashes the items skeleton.
  const cartItemsCount = await fetchCartItemsCount(userId);
  if (cartItemsCount === 0) {
    return <SectionTitle text="Empty Cart" />;
  }

  return (
    <Suspense fallback={<CartSkeleton itemsCount={cartItemsCount} />}>
      <CartContent userId={userId} />
    </Suspense>
  );
};
