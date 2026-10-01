import { CartSummary } from "./cart-summary";
import { fetchOrCreateCart, updateCartTotals } from "@/entities/cart/api";
import { SectionTitle } from "@/shared/components/section-title";
import { CartItems } from "@/widgets/cart";

export const CartContent = async ({ userId }: { userId: string }) => {
  console.time("fetchOrCreateCart");
  const currentCart = await fetchOrCreateCart(userId);
  console.timeEnd("fetchOrCreateCart");
  console.log({ currentCart });

  console.time("updateCartTotals");
  const cart = await updateCartTotals(currentCart);
  console.timeEnd("updateCartTotals");

  // The cart can still be emptied between the count above and this fetch.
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
