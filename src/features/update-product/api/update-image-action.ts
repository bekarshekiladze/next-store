"use server";

import { revalidatePath } from "next/cache";
import { imageSchema } from "@/entities/product";
import { FormAction } from "@/shared/components/form-container/model";
import { getErrorMessage, validateWithZodSchema } from "@/shared/utils";
import {
  db,
  deleteImage,
  getAdminUser,
  uploadImage,
} from "@/shared/utils/server";

export const updateImageAction: FormAction = async (_prevState, formData) => {
  try {
    const admin = await getAdminUser();
    if (!admin) {
      return { message: "You are not authorized to perform this action" };
    }

    const image = formData.get("image") as File;
    const productId = formData.get("id") as string;
    const oldImageUrl = formData.get("url") as string;

    const validatedFile = validateWithZodSchema(imageSchema, { image });

    if (!validatedFile.success) {
      return {
        message: "Please fix the validation errors",
        fieldErrors: { ...validatedFile.fieldErrors },
        formErrors: [...validatedFile.formErrors],
      };
    }

    const fullPath = await uploadImage(validatedFile.data.image);
    await deleteImage(oldImageUrl);

    await db.product.update({
      where: {
        id: productId,
      },
      data: {
        image: fullPath,
      },
    });

    revalidatePath(`/admin/products/${productId}/edit`);

    return { message: "Product Image updated successfully" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
