"use server";

import { revalidatePath } from "next/cache";
import { FormActionState } from "@/shared/components/form-container/model";
import { getErrorMessage } from "@/shared/utils";
import { db, getAuthUser } from "@/shared/utils/server";

type ToggleFavoriteActionProps = {
  productId: string;
  favoriteId: string | null;
  pathname: string;
};

export const toggleFavoriteAction = async ({
  productId,
  favoriteId,
  pathname,
}: ToggleFavoriteActionProps): Promise<FormActionState> => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    if (favoriteId) {
      await db.favorite.delete({
        where: {
          id: favoriteId,
          clerkId: user.id,
        },
      });
    } else {
      await db.favorite.create({
        data: {
          productId,
          clerkId: user.id,
        },
      });
    }
    revalidatePath(pathname);
    return { message: favoriteId ? "removed from faves" : "added to faves" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
