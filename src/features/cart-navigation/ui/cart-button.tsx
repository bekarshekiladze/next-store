import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import React, { Suspense } from "react";
import { CartCountBadge } from "./cart-count-badge";
import { CartButtonSkeleton } from "./cart-count-badge-skeleton";
import { Button } from "@/shared/components/button";

export const CartButton = () => {
  return (
    <Button
      asChild
      variant="outline"
      size="icon"
      className="relative flex justify-center items-center p-1"
    >
      <Link href="/cart">
        <ShoppingCart />
        <Suspense fallback={<CartButtonSkeleton />}>
          <CartCountBadge />
        </Suspense>
      </Link>
    </Button>
  );
};
