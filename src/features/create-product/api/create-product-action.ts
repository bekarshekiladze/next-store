"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db, getErrorMessage, validateWithZodSchema } from "@/shared/utils";

import product1 from "@/shared/assets/images/product-1.jpg";
import product2 from "@/shared/assets/images/product-2.jpg";
import product3 from "@/shared/assets/images/product-3.jpg";
import product4 from "@/shared/assets/images/product-4.jpg";
import { productSchema } from "@/entities/product";
import { ActionFunction } from "@/shared/components/form-container";

export const createProductAction: ActionFunction = async (
  prevState: any,
  formData: FormData,
) => {
  try {
    const user = await currentUser();
    if (!user || user.id !== process.env.ADMIN_USER_ID) {
      return { message: "You are not authorized to perform this action" };
    }

    const rawData = Object.fromEntries(formData);

    const validated = validateWithZodSchema(productSchema, rawData);

    if (!validated.success) {
      return {
        message: "Please fix the validation errors",
        fieldErrors: validated.fieldErrors,
        formErrors: validated.formErrors,
      };
    }

    // await db.product.create({
    //   data: {
    //     ...validated.data,
    //     image: product3.src,
    //     clerkId: user.id,
    //   },
    // });

    return { message: "product created" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
