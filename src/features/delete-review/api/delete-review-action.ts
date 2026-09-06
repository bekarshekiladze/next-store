"use server";

import { revalidatePath } from "next/cache";
import { db, getAuthUser } from "@/shared/utils/server";
import { getErrorMessage } from "@/shared/utils";

// Will be binded
export const deleteReviewAction = async (reviewId: string) => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    await db.review.delete({
      where: {
        id: reviewId,
        clerkId: user.id,
      },
    });

    revalidatePath("/reviews");
    return { message: "The review has been deleted." };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
