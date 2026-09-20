import React from "react";
import { auth } from "@clerk/nextjs/server";
import {
  fetchProductReviews,
  findExistingReview,
  ReviewCard,
} from "@/entities/review";
import { SectionTitle } from "@/shared/components/section-title";
import { SubmitReview } from "@/features/create-review";

export const ProductReviews = async ({ productId }: { productId: string }) => {
  const reviews = await fetchProductReviews(productId);

  const { userId } = auth();

  const reviewDoesNotExist =
    userId && !(await findExistingReview(userId, productId));

  if (reviews.length === 0) {
    return (
      <div className="mt-16">
        <SectionTitle text="no reviews yet" />
        <SubmitReview productId={productId} className="mt-8" />
      </div>
    );
  }

  return (
    <div className="mt-16">
      <SectionTitle text="product reviews" />
      {reviewDoesNotExist && (
        <SubmitReview productId={productId} className="mt-8" />
      )}
      <div className="gap-8 grid md:grid-cols-2 my-8">
        {reviews.map((review) => {
          const { comment, rating, authorImageUrl, authorName, id } = review;

          return (
            <ReviewCard
              key={id}
              comment={comment}
              rating={rating}
              image={authorImageUrl}
              name={authorName}
            />
          );
        })}
      </div>
    </div>
  );
};
