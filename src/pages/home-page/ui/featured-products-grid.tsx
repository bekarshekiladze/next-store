import { fetchFeaturedProducts } from "@/entities/product";
import { EmptyList } from "@/shared/components/empty-list";
import { ProductsGrid } from "@/widgets/products";

export const FeaturedProductsGrid = async () => {
  const products = await fetchFeaturedProducts();
  if (products.length === 0) {
    return <EmptyList />;
  }
  return <ProductsGrid products={products} />;
};
