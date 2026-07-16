import { Product } from "@prisma/client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/shared/utils";
import { Card, CardContent } from "@/shared/ui/card";
import { FavoriteToggleButton } from "@/features/favorite-toggle";

type ProductCardProps = {
  product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const { name, price, image, id: productId } = product;
  const dollarsAmount = formatCurrency(price);
  return (
    <article className="group relative">
      <Link href={`/products/${productId}`}>
        <Card className="group-hover:shadow-xl transition-shadow duration-500 'transform">
          <CardContent className="p-4">
            <div className="relative rounded h-64 md:h-48 overflow-hidden">
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width:768px) 100 vw, (max-width:1200px) 50vw, 33vw"
                priority
                className="rounded w-full object-cover group-hover:scale-110 transition-transform duration-500 transform"
              />
            </div>
            <div className="mt-4 text-center">
              <h2 className="text-lg capitalize">{name}</h2>
              <p className="mt-2 text-muted-foreground">{dollarsAmount}</p>
            </div>
          </CardContent>
        </Card>
      </Link>
      <div className="top-7 right-7 z-5 absolute">
        <FavoriteToggleButton productId={productId} />
      </div>
    </article>
  );
};
