"use server";

import { revalidatePath } from "next/cache";
import { productSchema } from "@/entities/product";
import { FormAction } from "@/shared/components/form-container/model";
import { getErrorMessage, validateWithZodSchema } from "@/shared/utils";
import { db, getAdminUser } from "@/shared/utils/server";

export const updateProductAction: FormAction = async (_prevState, formData) => {
  try {
    const admin = await getAdminUser();
    if (!admin) {
      return { message: "You are not authorized to perform this action" };
    }

    const productId = formData.get("id") as string;
    const rawData = Object.fromEntries(formData);
    const validatedFields = validateWithZodSchema(productSchema, rawData);

    console.log({ validatedFields });

    if (!validatedFields.success) {
      return {
        message: "Please fix the validation errors",
        fieldErrors: { ...validatedFields.fieldErrors },
        formErrors: [...validatedFields.formErrors],
      };
    }

    await db.product.update({
      where: {
        id: productId,
      },
      data: { ...validatedFields.data },
    });
    revalidatePath(`/admin/products/${productId}/edit`);
    return { message: "Product updated successfully" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
