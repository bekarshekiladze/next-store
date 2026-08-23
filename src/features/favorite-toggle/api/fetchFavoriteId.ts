import { db, getAuthUser } from "@/shared/utils/server";

export const fetchFavoriteId = async (productId: string) => {
  const user = await getAuthUser();
  if (!user) {
    return null;
  }

  const favorite = await db.favorite.findFirst({
    where: {
      productId,
      clerkId: user.id,
    },
  });

  return favorite ? favorite.id : null;
};
