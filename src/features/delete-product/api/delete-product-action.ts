"use server";

import { revalidatePath } from "next/cache";
import { FormActionState } from "@/shared/components/form-container/model";
import { db, deleteImage, getAdminUser } from "@/shared/utils/server";
import { getErrorMessage } from "@/shared/utils";

export const deleteProductAction = async (
  productId: string,
): Promise<FormActionState> => {
  try {
    const admin = await getAdminUser();
    if (!admin) {
      return { message: "You are not authorized to perform this action" };
    }
    const deletedProduct = await db.product.delete({
      where: {
        id: productId,
      },
    });

    await deleteImage(deletedProduct.image);

    revalidatePath("/admin/products");
    return { message: "product removed" };
  } catch (error) {
    return { message: getErrorMessage(error) };
  }
};
