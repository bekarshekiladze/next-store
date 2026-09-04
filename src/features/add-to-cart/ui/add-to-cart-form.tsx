"use client";

import React, { useState } from "react";
import { addToCartAction } from "../api";
import { FormContainer } from "@/shared/components/form-container";
import { SubmitButton } from "@/shared/components/submit-button";
import { Mode, SelectProductAmount } from "@/entities/cart";

export const AddToCartForm = ({ productId }: { productId: string }) => {
  const [amount, setAmount] = useState(1);

  return (
    <div className="mt-4">
      <SelectProductAmount
        mode={Mode.SingleProduct}
        amount={amount}
        setAmount={setAmount}
      />
      <FormContainer action={addToCartAction}>
        <input type="hidden" name="productId" value={productId} />
        <input type="hidden" name="amount" value={amount} />
        <SubmitButton className="mt-8">add to cart</SubmitButton>
      </FormContainer>
    </div>
  );
};
