"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/shared/utils/server";
import { getErrorMessage } from "@/shared/utils";

// Will be binded
export const deleteReviewAction = async (reviewId: string) => {
  try {
    await db.review.delete({
      where: {
        id: reviewId,
      },
    });

    revalidatePath("/reviews");
    return { message: "The review has been deleted." };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
