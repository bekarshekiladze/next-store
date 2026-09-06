"use server";

import { revalidatePath } from "next/cache";
import { fetchOrCreateCart, updateCartTotals } from "@/entities/cart/api";
import { getErrorMessage } from "@/shared/utils";
import { db, getAuthUser } from "@/shared/utils/server";

export const updateCartItem = async (amount: number, cartItemId: string) => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    const cart = await fetchOrCreateCart(user.id, true);

    await db.cartItem.update({
      where: { id: cartItemId, cartId: cart.id },
      data: {
        amount: Number.isFinite(amount) ? Math.max(1, Math.trunc(amount)) : 1,
      },
    });

    await updateCartTotals(cart);
    revalidatePath("/", "layout");

    return { message: "cart updated" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
