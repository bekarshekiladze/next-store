import React from "react";
import { fetchProductReviews, ReviewCard } from "@/entities/review";
import { SectionTitle } from "@/shared/components/section-title";

export const ProductReviews = async ({ productId }: { productId: string }) => {
  const reviews = await fetchProductReviews(productId);

  return (
    <div className="mt-16">
      <SectionTitle text="product reviews" />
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
