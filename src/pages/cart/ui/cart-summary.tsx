import { Cart } from "@prisma/client";
import React from "react";
import { formatCurrency } from "@/shared/utils";
import { Separator } from "@/shared/ui/separator";
import { Card, CardTitle } from "@/shared/ui/card";
import { FormContainer } from "@/shared/components/form-container";
import { createOrderAction } from "@/entities/order/api/order.api";
import { SubmitButton } from "@/shared/components/submit-button";

export const CartSummary = ({ cart }: { cart: Cart }) => {
  const { cartTotal, shipping, tax, orderTotal } = cart;

  return (
    <div>
      <Card className="p-8">
        <CartSummaryRow label="Subtotal" amount={cartTotal} />
        <CartSummaryRow label="Shipping" amount={shipping} />
        <CartSummaryRow label="Tax" amount={tax} />
        <CardTitle className="mt-8">
          <CartSummaryRow label="Order Total" amount={orderTotal} lastRow />
        </CardTitle>
      </Card>
      <FormContainer action={createOrderAction}>
        <SubmitButton className="mt-8 w-full">Place Order</SubmitButton>
      </FormContainer>
    </div>
  );
};

type CartSummaryRowProps = {
  label: string;
  amount: number;
  lastRow?: boolean;
};

const CartSummaryRow = ({ label, amount, lastRow }: CartSummaryRowProps) => {
  return (
    <>
      <p className="flex justify-between text-sm">
        <span>{label}</span>
        <span>{formatCurrency(amount)}</span>
      </p>
      {lastRow ? null : <Separator className="my-2" />}
    </>
  );
};
