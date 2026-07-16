import { Product } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { formatCurrency } from "@/shared/utils";
import { Card, CardContent } from "@/shared/ui/card";
import { FavoriteToggleButton } from "@/features/favorite-toggle";

type ProductsListProps = {
  products: Product[];
};

export const ProductsList = ({ products }: ProductsListProps) => {
  return (
    <div className="gap-y-8 grid mt-12">
      {products.map((product) => {
        const { name, price, image, company } = product;
        const dollarsAmount = formatCurrency(price);
        const productId = product.id;
        return (
          <article key={productId} className="group relative">
            <Link href={`/products/${productId}`}>
              <Card className="group-hover:shadow-xl transition-shadow duration-500 transform">
                <CardContent className="gap-y-4 grid md:grid-cols-3 p-8">
                  <div className="relative md:w-48 h-64 md:h-48">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                      priority
                      className="rounded w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-semibold text-xl capitalize">{name}</h2>
                    <h4 className="text-muted-foreground">{company}</h4>
                  </div>
                  <p className="md:ml-auto text-muted-foreground text-lg">
                    {dollarsAmount}
                  </p>
                </CardContent>
              </Card>
            </Link>
            <div className="right-8 bottom-8 z-5 absolute">
              <FavoriteToggleButton productId={productId} />
            </div>
          </article>
        );
      })}
    </div>
  );
};
