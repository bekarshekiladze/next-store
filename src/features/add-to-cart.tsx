import { Button } from "@/shared/components/button";

export const AddToCart = ({ productId }: { productId: string }) => {
  return (
    <Button className="mt-8 capitalize" size="lg">
      add to cart
    </Button>
  );
};
