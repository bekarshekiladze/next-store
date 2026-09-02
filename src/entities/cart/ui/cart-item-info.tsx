import Link from "next/link";
import React from "react";

type CartItemInfoProps = {
  name: string;
  company: string;
  productId: string;
};

export const CartItemInfo = ({
  name,
  company,
  productId,
}: CartItemInfoProps) => {
  return (
    <div className="sm:w-48">
      <Link href={`/products/${productId}`}>
        <h3 className="font-medium hover:underline capitalize">{name}</h3>
      </Link>
      <h4 className="mt-2 text-xs capitalize">{company}</h4>
    </div>
  );
};
