"use server";

import { revalidatePath } from "next/cache";
import {
  fetchOrCreateCart,
  updateCartTotals,
  updateOrCreateCartItem,
} from "@/entities/cart/api";
import { fetchSingleProduct } from "@/entities/product";
import { FormAction } from "@/shared/components/form-container/model";
import { getErrorMessage } from "@/shared/utils";
import { getAuthUser } from "@/shared/utils/server";

export const addToCartAction: FormAction = async (_prevState, formData) => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    const productId = formData.get("productId") as string;
    if (!productId) {
      throw new Error("We couldn't get the product id");
    }

    const rawAmount = Number(formData.get("amount"));
    const amount = Number.isFinite(rawAmount) ? Math.max(1, Math.trunc(rawAmount)) : 1;

    const product = await fetchSingleProduct(productId);
    if (!product) {
      throw new Error("theres no such product in our store");
    }

    const cart = await fetchOrCreateCart(user.id);
    await updateOrCreateCartItem(productId, cart.id, amount);
    await updateCartTotals(cart);
    revalidatePath("/", "layout");
    return { message: "Product added to the cart" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
