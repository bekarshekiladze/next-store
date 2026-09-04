import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";
import { CartSummary } from "./cart-summary";
import { fetchOrCreateCart, updateCartTotals } from "@/entities/cart/api";
import { SectionTitle } from "@/shared/components/section-title";
import { CartItems } from "@/widgets/cart/ui";

export const Cart = async () => {
  const { userId } = auth();
  if (!userId) {
    redirect("/");
  }

  const currentCart = await fetchOrCreateCart(userId);
  const cart = await updateCartTotals(currentCart);
  if (cart.numItemsInCart === 0) {
    return <SectionTitle text="Empty Cart" />;
  }

  return (
    <>
      <SectionTitle text="Shopping Cart" />
      <div className="gap-4 grid lg:grid-cols-12 mt-8">
        {/* Cart Items List Column */}
        <div className="lg:col-span-8">
          <CartItems cartItems={cart.cartItems} />
        </div>
        {/* Cart Totals Column */}
        <div className="lg:col-span-4">
          <CartSummary cart={cart} />
        </div>
      </div>
    </>
  );
};
