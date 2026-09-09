"use client";

import React, { RefObject, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { updateCartItemAction } from "../api";
import { Mode } from "@/entities/cart/model";
import { SelectProductAmount } from "@/entities/cart/ui";
import { useToast } from "@/shared/ui/use-toast";
import { FormContainer } from "@/shared/components/form-container";

const AmountField = ({
  quantity,
  amountRef,
}: {
  quantity: number;
  amountRef: RefObject<HTMLInputElement>;
}) => {
  const { pending } = useFormStatus();
  const { toast } = useToast();

  return (
    <SelectProductAmount
      mode={Mode.CartItem}
      amount={quantity}
      isLoading={pending}
      setAmount={async (value) => {
        toast({ description: "calculating..." });
        if (amountRef.current) {
          amountRef.current.value = String(value);
          amountRef.current.form?.requestSubmit();
        }
      }}
    />
  );
};

export const UpdateCartItemAmount = ({
  cartItemId,
  quantity,
}: {
  cartItemId: string;
  quantity: number;
}) => {
  const amountRef = useRef<HTMLInputElement>(null);

  return (
    <FormContainer action={updateCartItemAction}>
      <input type="hidden" name="cartItemId" value={cartItemId} />
      <input
        ref={amountRef}
        type="hidden"
        name="amount"
        defaultValue={quantity}
      />

      <AmountField quantity={quantity} amountRef={amountRef} />
    </FormContainer>
  );
};
