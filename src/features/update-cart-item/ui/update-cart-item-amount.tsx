"use client";

import React, { useState } from "react";
import { updateCartItem } from "../api";
import { Mode } from "@/entities/cart/model";
import { SelectProductAmount } from "@/entities/cart/ui";
import { useToast } from "@/shared/ui/use-toast";

export const UpdateCartItemAmount = ({
  cartItemId,
  quantity,
}: {
  cartItemId: string;
  quantity: number;
}) => {
  const [amount, setAmount] = useState(quantity);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAmountChange = async (value: number) => {
    setIsLoading(true);
    toast({ description: "calculating..." });
    const result = await updateCartItem(value, cartItemId);
    setAmount(value);
    toast({ description: result.message });
    setIsLoading(false);
  };

  return (
    <SelectProductAmount
      mode={Mode.CartItem}
      amount={amount}
      setAmount={handleAmountChange}
      isLoading={isLoading}
    />
  );
};
