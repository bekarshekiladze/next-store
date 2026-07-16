import React from "react";
import { LayoutOptions, ProductsContainer } from "@/widgets/products";

type ProductsProps = {
  searchParams: { layout?: LayoutOptions; search?: string };
  search: string;
};

export const Products = ({ searchParams }: ProductsProps) => {
  const layout = searchParams.layout || "grid";
  const search = searchParams.search || "";
  return <ProductsContainer layout={layout} search={search} />;
};
