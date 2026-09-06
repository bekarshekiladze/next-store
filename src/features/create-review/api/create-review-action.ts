"use server";

import { revalidatePath } from "next/cache";
import { reviewSchema } from "@/entities/review/model";
import { FormAction } from "@/shared/components/form-container/model";
import { getErrorMessage, validateWithZodSchema } from "@/shared/utils";
import { db, getAuthUser } from "@/shared/utils/server";

export const createReviewAction: FormAction = async (_prevState, formData) => {
  try {
    const user = await getAuthUser();
    if (!user) {
      return { message: "need auth first" };
    }

    const rawData = Object.fromEntries(formData);

    const validatedFields = validateWithZodSchema(reviewSchema, rawData);

    if (!validatedFields.success) {
      return {
        message: "Please fix the validation errors",
        fieldErrors: {
          ...validatedFields.fieldErrors,
        },
        formErrors: [...validatedFields.formErrors],
      };
    }

    await db.review.create({
      data: {
        ...validatedFields.data,
        clerkId: user.id,
        authorImageUrl: user.imageUrl,
      },
    });

    revalidatePath(`/products/${validatedFields.data.productId}`);

    return { message: "review submitted successfully" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
