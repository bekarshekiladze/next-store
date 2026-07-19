import { ProductDetails } from "@/widgets/product-details";

type SingleProductProps = {
  params: { id: string };
};

export const SingleProduct = ({ params }: SingleProductProps) => {
  return <ProductDetails id={params.id} />;
};
