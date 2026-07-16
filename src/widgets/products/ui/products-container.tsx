import React from "react";
import Link from "next/link";
import { Grid2x2CheckIcon, ListCheckIcon } from "lucide-react";
import { ProductsGrid } from "./products-grid";
import { ProductsList } from "./products-list";
import { fetchAllProducts } from "@/entities/product";
import { Button } from "@/shared/components/button";
import { Separator } from "@/shared/ui/separator";

export type LayoutOptions = "grid" | "list";

type ProductsContainerProps = { layout: LayoutOptions; search: string };

export const ProductsContainer = async ({
  layout,
  search,
}: ProductsContainerProps) => {
  const products = await fetchAllProducts({ search });
  const totalProducts = products.length;
  const searchTerm = search ? `&search=${search}` : "";
  console.log(searchTerm);

  return (
    <>
      {/* HEADER */}
      <section>
        <div className="flex justify-between items-center">
          <h4 className="font-medium text-lg">
            {totalProducts} product{totalProducts > 1 && "s"}
          </h4>
          <div className="flex gap-x-4">
            <Button variant={layout === "grid" ? "default" : "ghost"} asChild>
              <Link href={`/products?layout=grid${searchTerm}`}>
                <Grid2x2CheckIcon />
              </Link>
            </Button>
            <Button variant={layout === "list" ? "default" : "ghost"} asChild>
              <Link href={`/products?layout=list${searchTerm}`}>
                <ListCheckIcon />
              </Link>
            </Button>
          </div>
        </div>
        <Separator className="mt-4" />
      </section>
      {/* PRODUCTS */}
      <div>
        {totalProducts === 0 ? (
          <h5 className="mt-16 text-2xl">
            Sorry, no products matched your search...
          </h5>
        ) : layout === "grid" ? (
          <ProductsGrid products={products} />
        ) : (
          <ProductsList products={products} />
        )}
      </div>
    </>
  );
};
