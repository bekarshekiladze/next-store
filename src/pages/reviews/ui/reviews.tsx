import { auth } from "@clerk/nextjs/server";
import React from "react";
import { redirect } from "next/navigation";
import {
  fetchProductReviewsByUser,
  ReviewCard,
  ReviewCardProps,
} from "@/entities/review";
import { SectionTitle } from "@/shared/components/section-title";
import { DeleteReview } from "@/features/delete-review";

export const Reviews = async () => {
  const { userId } = auth();
  if (!userId) {
    redirect("/");
  }

  const reviews = await fetchProductReviewsByUser(userId);
  if (reviews.length === 0) {
    return <SectionTitle text="you have no reviews yet" />;
  }

  return (
    <>
      <SectionTitle text="Your Reviews" />
      <section className="gap-8 grid md:grid-cols-2 mt-4">
        {reviews.map((review) => {
          const { comment, rating, product, id } = review;
          const reviewInfo: ReviewCardProps = {
            comment,
            rating,
            image: product.image,
            name: product.name,
          };

          return (
            <ReviewCard key={id} {...reviewInfo}>
              <DeleteReview reviewId={id} />
            </ReviewCard>
          );
        })}
      </section>
    </>
  );
};
