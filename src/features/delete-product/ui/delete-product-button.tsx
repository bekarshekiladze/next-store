"use client";

import React from "react";
import { LucideTrash2 } from "lucide-react";
import { deleteProductAction } from "../api/delete-product-action";
import { FormContainer } from "@/shared/components/form-container";
import { SubmitButton } from "@/shared/components/submit-button";

export const DeleteProductButton = ({ productId }: { productId: string }) => {
  const action = deleteProductAction.bind(null, productId);

  return (
    <FormContainer action={action} initialState={{ message: "" }}>
      <SubmitButton variant={"destructive"} size="icon">
        <LucideTrash2 />
      </SubmitButton>
    </FormContainer>
  );
};
