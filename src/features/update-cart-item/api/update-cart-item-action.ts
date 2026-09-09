"use server";

import { revalidatePath } from "next/cache";
import { fetchOrCreateCart, updateCartTotals } from "@/entities/cart/api";
import { getErrorMessage } from "@/shared/utils";
import { db, getAuthUser } from "@/shared/utils/server";
import { FormAction } from "@/shared/components/form-container/model";

export const updateCartItemAction: FormAction = async (
  _prevState,
  formData,
) => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    const cartItemId = formData.get("cartItemId") as string;
    const rawAmount = Number(formData.get("amount"));
    const amount = Number.isFinite(rawAmount)
      ? Math.max(1, Math.trunc(rawAmount))
      : 1;

    const cart = await fetchOrCreateCart(user.id, true);

    await db.cartItem.update({
      where: { id: cartItemId, cartId: cart.id },
      data: { amount },
    });

    await updateCartTotals(cart);

    revalidatePath("/", "layout");

    return { message: "cart updated" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
