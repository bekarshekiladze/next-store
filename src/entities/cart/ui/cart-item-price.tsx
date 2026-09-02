import React from "react";
import { formatCurrency } from "@/shared/utils";

export const CartItemPrice = ({ price }: { price: number }) => {
  return <p className="md:ml-auto font-medium">{formatCurrency(price)}</p>;
};
