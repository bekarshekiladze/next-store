import { db, getAuthUser } from "@/shared/utils/server";

export const fetchUserFavorites = async () => {
  const user = await getAuthUser();
  if (!user) {
    throw new Error("You should be signed it to do such action");
  }

  const favorites = await db.favorite.findMany({
    where: {
      clerkId: user.id,
    },
    include: {
      product: true,
    },
  });

  return favorites;
};
