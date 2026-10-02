import { db } from "@/shared/utils/server";
import { getAdminUser } from "@/shared/utils/server/auth";
import { unstable_cache } from "next/cache";

export const fetchFeaturedProducts = async () => {
  const products = await db.product.findMany({
    where: {
      featured: true,
    },
  });
  return products;
};

export const fetchAllProducts = ({ search = "" }) => {
  return db.product.findMany({
    where: {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
      ],
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const fetchSingleProduct = async (productId: string) => {
  return db.product.findUnique({
    where: {
      id: productId,
    },
  });
};

export const fetchAdminProducts = async () => {
  const adminUser = await getAdminUser();

  if (!adminUser) {
    throw new Error("You must be logged in as an admin to access this route");
  }

  const products = await db.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return products;
};

export const fetchAdminProductDetails = async (productId: string) => {
  const adminUser = await getAdminUser();

  if (!adminUser) {
    throw new Error("You must be logged in as an admin to access this route");
  }

  const product = await db.product.findUnique({
    where: {
      id: productId,
    },
  });

  return product;
};

// Caches the featured product count for 1 hour to avoid repeated database queries.
// Featured products are still fetched separately on each call.
export const fetchFeaturedCount = unstable_cache(
  async () => {
    return await db.product.count({ where: { featured: true } });
  },
  ["featured-products-count"],
  { revalidate: 3600 },
);
