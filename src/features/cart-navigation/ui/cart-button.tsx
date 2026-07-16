import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "@/shared/components/button";

export const CartButton = () => {
  const numItemsInCart = 9;
  return (
    <Button
      asChild
      variant="outline"
      size="icon"
      className="relative flex justify-center items-center p-1"
    >
      <Link href="/cart">
        <ShoppingCart />
        <span className="-top-3 -right-3 absolute flex justify-center items-center bg-primary rounded-full w-6 h-6 text-white text-xs">
          {numItemsInCart}
        </span>
      </Link>
    </Button>
  );
};
