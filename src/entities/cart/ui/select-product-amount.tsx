import React from "react";
import { Mode } from "../model/types";
import { Input } from "@/shared/components/input";

type SelectProductAmountProps = {
  mode: Mode.SingleProduct;
  amount: number;
  setAmount: (value: number) => void;
};

type SelectCartItemAmountProps = {
  mode: Mode.CartItem;
  amount: number;
  setAmount: (value: number) => Promise<void>;
  isLoading: boolean;
};

export const SelectProductAmount = (
  props: SelectProductAmountProps | SelectCartItemAmountProps,
) => {
  const { mode, amount, setAmount } = props;

  const cartItem = mode === Mode.CartItem;

  return (
    <Input
      type="number"
      fieldProps={{ label: "Amount:" }}
      defaultValue={amount.toString()}
      onChange={(event) => {
        setAmount(Number(event.target.value));
      }}
      disabled={cartItem ? props.isLoading : false}
      className={cartItem ? "w-[100px]" : "w-[150px]"}
    />
  );
};
