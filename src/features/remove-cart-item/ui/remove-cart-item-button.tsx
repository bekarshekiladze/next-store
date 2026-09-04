import React from "react";
import { removeCartItemAction } from "../api";
import { FormContainer } from "@/shared/components/form-container";
import { SubmitButton } from "@/shared/components/submit-button";

export const RemoveCartItemButton = ({
  cartItemId,
}: {
  cartItemId: string;
}) => {
  return (
    <FormContainer action={removeCartItemAction}>
      <input type="hidden" name="id" value={cartItemId} />
      <SubmitButton size={"sm"}>remove</SubmitButton>
    </FormContainer>
  );
};
