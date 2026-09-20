import React from "react";
import { Mode } from "../model/types";
import { Input } from "@/shared/components/input";
import { useDebouncedCallback } from "use-debounce";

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

  const debouncedInputHandler = useDebouncedCallback(setAmount, 500);

  const cartItem = mode === Mode.CartItem;

  return (
    <Input
      type="number"
      min={1}
      fieldProps={{ label: "Amount:" }}
      defaultValue={amount.toString()}
      onChange={(event) => {
        const value = Number(event.target.value);
        debouncedInputHandler(
          Number.isFinite(value) ? Math.max(1, Math.trunc(value)) : 1,
        );
      }}
      disabled={cartItem ? props.isLoading : false}
      className={cartItem ? "w-[100px]" : "w-[150px]"}
    />
  );
};
