import Link from "next/link";
import { Button } from "@/shared/components/button";

export const ProductNotFound = () => {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className="font-semibold text-2xl">Product not found</h2>
      <p className="text-muted-foreground">
        The product you&apos;re looking for doesn&apos;t exist or was removed.
      </p>
      <Button asChild>
        <Link href="/products">Back to products</Link>
      </Button>
    </div>
  );
};
