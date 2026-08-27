import { SubmitReview } from "@/features/create-review";
import { ProductDetails } from "@/widgets/product-details";
import { ProductReviews } from "@/widgets/product-reviews/ui";

type SingleProductProps = {
  params: { id: string };
};

export const SingleProduct = ({ params }: SingleProductProps) => {
  return (
    <>
      <ProductDetails id={params.id} />
      <SubmitReview productId={params.id} />
      <ProductReviews productId={params.id} />
    </>
  );
};
