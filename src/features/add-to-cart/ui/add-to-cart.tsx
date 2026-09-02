import React from "react";
import { auth } from "@clerk/nextjs/server";
import { CartSigninButton } from "./cart-signin-button";
import { AddToCartForm } from "./add-to-cart-form";

export const AddToCart = ({ productId }: { productId: string }) => {
  const { userId } = auth();

  if (!userId) {
    return (
      <div className="mt-8">
        <CartSigninButton />
      </div>
    );
  }

  return <AddToCartForm productId={productId} />;
};
