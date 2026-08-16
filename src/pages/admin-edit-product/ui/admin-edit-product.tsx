import React from "react";
import { notFound } from "next/navigation";
import {
  fetchAdminProductDetails,
  ProductFormFields,
} from "@/entities/product";
import { FormContainer } from "@/shared/components/form-container";
import {
  ImageInputContainer,
  updateProductAction,
} from "@/features/update-product";
import { SubmitButton } from "@/shared/components/submit-button";
import { updateImageAction } from "@/features/update-product/api/update-image-action";

type AdminEditProductProps = {
  params: { id: string };
};

export const AdminEditProduct = async ({ params }: AdminEditProductProps) => {
  const { id } = params;

  const product = await fetchAdminProductDetails(id);
  if (!product) {
    notFound();
  }

  const { name, company, description, featured, price } = product;

  return (
    <section>
      <h1 className="mb-8 font-semibold text-2xl capitalize">update product</h1>
      <div className="p-8 border rounded">
        <FormContainer
          action={updateImageAction}
          initialState={{ message: "" }}
        >
          <ImageInputContainer
            name="image"
            image={product.image}
            text="update image"
          >
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="url" value={product.image} />
          </ImageInputContainer>
        </FormContainer>
        <FormContainer
          action={updateProductAction}
          initialState={{ message: "" }}
        >
          <div className="gap-4 grid md:grid-cols-2 my-4">
            <input type="hidden" name="id" value={id} />
            <ProductFormFields
              isImageInput={false}
              {...{ name, company, description, featured, price }}
            />
            <SubmitButton className="mt-8">save</SubmitButton>
          </div>
        </FormContainer>
      </div>
    </section>
  );
};
