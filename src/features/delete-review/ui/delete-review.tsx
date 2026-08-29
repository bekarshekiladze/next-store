import React from "react";
import { LucideTrash2 } from "lucide-react";
import { deleteReviewAction } from "../api";
import { FormContainer } from "@/shared/components/form-container";
import { SubmitButton } from "@/shared/components/submit-button";

export const DeleteReview = ({ reviewId }: { reviewId: string }) => {
  const action = deleteReviewAction.bind(null, reviewId);
  return (
    <FormContainer action={action}>
      <SubmitButton variant={"ghost"} size={"icon"}>
        <LucideTrash2 />
      </SubmitButton>
    </FormContainer>
  );
};
