import React from "react";
import { SectionTitle } from "@/shared/components/section-title";
import { CartItemsSkeleton } from "@/widgets/cart/ui/cart-items-skeleton";

const loading = () => {
  return (
    <>
      <SectionTitle text="Shopping Cart" />
      <div className="gap-4 grid lg:grid-cols-12 mt-8">
        {/* Cart Items List Column */}
        <div className="lg:col-span-8">
          <CartItemsSkeleton />
        </div>
        {/* Cart Totals Column */}
        <div className="lg:col-span-4">
          {/* <CartSummary cart={cart} /> */}
        </div>
      </div>
    </>
  );
};

export default loading;
