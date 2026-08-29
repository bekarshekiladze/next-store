"use client";

import { useUser } from "@clerk/nextjs";
import React, { useState } from "react";
import { createReviewAction } from "../api";
import { RatingInput } from "./rating-input";
import { Button } from "@/shared/components/button";
import { Card } from "@/shared/ui/card";
import {
  FormContainer,
  useFormFieldError,
} from "@/shared/components/form-container";
import { Textarea } from "@/shared/components/textarea";
import { SubmitButton } from "@/shared/components/submit-button";

export const SubmitReview = ({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) => {
  const [isReviewFormVisible, setIsReviewFormVisible] = useState(false);
  const { user } = useUser();

  return (
    <div className={className}>
      <Button
        size={"lg"}
        className="capitalize"
        onClick={() => setIsReviewFormVisible(!isReviewFormVisible)}
      >
        leave review
      </Button>
      {isReviewFormVisible && (
        <Card className="mt-8 p-8">
          <FormContainer action={createReviewAction}>
            <input type="hidden" name="productId" value={productId} />
            <input
              type="hidden"
              name="authorName"
              value={user?.firstName ?? "user"}
            />
            <input
              type="hidden"
              name="authorImageUrl"
              value={user?.imageUrl ?? ""}
            />
            <RatingInput name="rating" labelText="rating" />
            <Textarea
              name="comment"
              fieldProps={{ label: "feedback" }}
              defaultValue={"Outstanding product"}
            />
            <SubmitButton className="mt-4">submit review</SubmitButton>
          </FormContainer>
        </Card>
      )}
    </div>
  );
};
