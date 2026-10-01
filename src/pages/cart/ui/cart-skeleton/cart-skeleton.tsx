import React from "react";
import { CartItemsSkeleton } from "./cart-items-skeleton";
import { SectionTitle } from "@/shared/components/section-title";

export const CartSkeleton = ({ itemsCount }: { itemsCount: number }) => {
  return (
    <>
      <SectionTitle text="Shopping Cart" />
      <div className="gap-4 grid lg:grid-cols-12 mt-8">
        {/* Cart Items List Column */}
        <div className="lg:col-span-8">
          <CartItemsSkeleton count={itemsCount} />
        </div>
        {/* Cart Totals Column */}
        <div className="lg:col-span-4">{/* <CartSummary cart={cart} /> */}</div>
      </div>
    </>
  );
};
