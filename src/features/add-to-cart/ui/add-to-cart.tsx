"use client";

import React from "react";
import { useAuth } from "@clerk/nextjs";
import { CartSigninButton } from "./cart-signin-button";
import { AddToCartForm } from "./add-to-cart-form";

export const AddToCart = ({ productId }: { productId: string }) => {
  const { userId } = useAuth();

  if (!userId) {
    return (
      <div className="mt-8">
        <CartSigninButton />
      </div>
    );
  }

  return <AddToCartForm productId={productId} />;
};
