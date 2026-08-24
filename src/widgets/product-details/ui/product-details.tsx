import { notFound } from "next/navigation";
import Image from "next/image";
import { fetchSingleProduct } from "@/entities/product";
import { BreadCrumbs, Crumb } from "@/shared/components/breadcrumbs";
import { FavoriteToggleButton } from "@/features/favorite-toggle";
import { ProductRating } from "@/entities/product/ui/product-rating";
import { formatCurrency } from "@/shared/utils";
import { ShareProductButto } from "@/features/share-product/ui";
import { SubmitReview } from "@/features/create-review";

export const ProductDetails = async ({ id }: { id: string }) => {
  const product = await fetchSingleProduct(id);
  if (!product) {
    notFound();
  }
  const { name, image, company, description, price } = product;
  const dollarsAmount = formatCurrency(price);

  return (
    <section>
      <BreadCrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: name },
        ]}
      />
      <div className="gap-y-8 lg:gap-x-16 grid lg:grid-cols-2 mt-6">
        {/* Image FIRST COL */}
        <div className="relative h-80 lg:h-full">
          <Image
            src={image}
            alt={name}
            fill
            priority
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            className="rounded w-full object-cover"
          />
        </div>
        {/* PRODUCT INFO SECOND COL */}
        <div>
          <div className="flex items-center gap-x-8">
            <h1 className="font-bold text-3xl capitalize">{name}</h1>
            <div className="flex items-center gap-x-2">
              <FavoriteToggleButton productId={id} />
              <ShareProductButto name={product.name} productId={product.id} />
            </div>
          </div>
          <ProductRating productId={id} />
          <h4 className="mt-2 text-xl">{company}</h4>
          <p className="inline-block bg-muted mt-3 p-2 rounded text-md">
            {dollarsAmount}
          </p>
          <p className="mt-6 text-muted-foreground leading-8">{description}</p>
        </div>
      </div>
      <SubmitReview productId={id} />
    </section>
  );
};
