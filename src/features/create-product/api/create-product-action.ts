"use server";

import { revalidatePath } from "next/cache";
import { imageSchema, productSchema } from "@/entities/product";
import { uploadImage } from "@/shared/utils/server/supabase";
import { getErrorMessage, validateWithZodSchema } from "@/shared/utils";
import { db, getAdminUser } from "@/shared/utils/server";
import { FormAction } from "@/shared/components/form-container/model";

export const createProductAction: FormAction = async (_prevState, formData) => {
  try {
    const user = await getAdminUser();
    if (!user) {
      return { message: "You are not authorized to perform this action" };
    }

    const rawData = Object.fromEntries(formData);

    const file = formData.get("image") as File;

    const validated = validateWithZodSchema(productSchema, rawData);
    const validatedFile = validateWithZodSchema(imageSchema, { image: file });

    if (!validated.success || !validatedFile.success) {
      return {
        message: "Please fix the validation errors",
        fieldErrors: {
          ...(!validated.success ? validated.fieldErrors : {}),
          ...(!validatedFile.success ? validatedFile.fieldErrors : {}),
        },
        formErrors: [
          ...(!validated.success ? validated.formErrors : []),
          ...(!validatedFile.success ? validatedFile.formErrors : []),
        ],
      };
    }

    const fullPath = await uploadImage(validatedFile.data.image);

    await db.product.create({
      data: {
        ...validated.data,
        image: fullPath,
        clerkId: user.id,
      },
    });

    revalidatePath("/admin/products");

    return { message: "product created" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
