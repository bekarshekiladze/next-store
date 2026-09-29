"use client";

import React from "react";
import {
  CartItemImage,
  CartItemInfo,
  CartItemPrice,
  CartItemWithProduct,
} from "@/entities/cart";
import { Card } from "@/shared/ui/card";
import { UpdateCartItemAmount } from "@/features/update-cart-item/ui";
import { RemoveCartItemButton } from "@/features/remove-cart-item/ui";

type CartItemsProps = {
  cartItems: CartItemWithProduct[];
};

export const CartItems = ({ cartItems }: CartItemsProps) => {
  return (
    <div className="space-y-8">
      {cartItems.map((cartItem) => {
        const { id, amount } = cartItem;
        const { image, name, company, price, id: productId } = cartItem.product;

        return (
          <Card
            key={id}
            className="flex md:flex-row flex-col flex-wrap gap-x-4 gap-y-4 p-6 mp-8"
          >
            <CartItemImage image={image} name={name} className="w-full sm:w-32 h-36 sm:h-32"/>
            <CartItemInfo company={company} name={name} productId={productId} />
            <div className="space-y-6 md:ml-8">
              <UpdateCartItemAmount cartItemId={id} quantity={amount} />
              <RemoveCartItemButton cartItemId={id} />
            </div>
            <CartItemPrice price={price} />
          </Card>
        );
      })}
    </div>
  );
};
