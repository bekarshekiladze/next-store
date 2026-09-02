import React from "react";
import {
  CartItemImage,
  CartItemInfo,
  CartItemPrice,
  CartItemWithProduct,
} from "@/entities/cart";
import { Card } from "@/shared/ui/card";

type CartItemsProps = {
  cartItems: CartItemWithProduct[];
};

export const CartItems = ({ cartItems }: CartItemsProps) => {
  return (
    <div>
      {cartItems.map((cartItem) => {
        const { id, amount } = cartItem;
        const { image, name, company, price, id: productId } = cartItem.product;

        return (
          <Card
            key={id}
            className="flex md:flex-row flex-col flex-wrap gap-x-4 gap-y-4 p-6 mp-8"
          >
            <CartItemImage image={image} name={name} />
            <CartItemInfo company={company} name={name} productId={productId} />
            <CartItemPrice price={price} />
          </Card>
        );
      })}
    </div>
  );
};
