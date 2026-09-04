"use server";

import { revalidatePath } from "next/cache";
import { fetchOrCreateCart, updateCartTotals } from "@/entities/cart/api";
import { FormAction } from "@/shared/components/form-container/model";
import { getErrorMessage } from "@/shared/utils";
import { db, getAuthUser } from "@/shared/utils/server";

export const removeCartItemAction: FormAction = async (
  _prevState,
  formData,
) => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    const cartItemId = formData.get("id") as string;

    const cart = await fetchOrCreateCart(user.id, true);

    await db.cartItem.delete({
      where: {
        id: cartItemId,
        cartId: cart.id,
      },
    });

    await updateCartTotals(cart);

    revalidatePath("/cart", "layout");

    return { message: "item removed successfully" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
