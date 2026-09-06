"use server";

import { redirect } from "next/navigation";
import { fetchOrCreateCart } from "@/entities/cart/api";
import { getErrorMessage } from "@/shared/utils";
import { db, getAuthUser } from "@/shared/utils/server";

export const createOrderAction = async () => {
  let orderId: null | string = null;
  let cartId: null | string = null;

  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    const cart = await fetchOrCreateCart(user.id, true);
    if (cart.numItemsInCart === 0) {
      return { message: "Your cart is empty" };
    }
    cartId = cart.id;

    await db.order.deleteMany({
      where: {
        clerkId: user.id,
        isPaid: false,
      },
    });

    const order = await db.order.create({
      data: {
        clerkId: user.id,
        products: cart.numItemsInCart,
        orderTotal: cart.orderTotal,
        tax: cart.tax,
        shipping: cart.shipping,
        email: user.emailAddresses[0].emailAddress,
      },
    });

    orderId = order.id;
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
  redirect(`/checkout?orderId=${orderId}&cartId=${cartId}`);
};
