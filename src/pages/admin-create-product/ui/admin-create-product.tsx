import React from "react";
import { faker } from "@faker-js/faker";

import { SubmitButton } from "@/shared/components/submit-button";
import { FormContainer } from "@/shared/components/form-container";
import { createProductAction } from "@/features/create-product";
import { ProductFormFields } from "@/entities/product";

export const AdminCreateProduct = () => {
  const name = faker.commerce.productName();
  const company = faker.company.name();
  const description = faker.lorem.paragraph({ min: 10, max: 12 });
  const DEFAULT_PRICE = 100;
  const DEFAULT_FEATURED = true;

  const initialState = {
    message: "",
  };

  return (
    <section>
      <h2 className="mb-8 font-semibold text-2xl capitalize">create product</h2>
      <div className="p-8 border rounded-md">
        <FormContainer action={createProductAction} initialState={initialState}>
          <ProductFormFields
            name={name}
            company={company}
            description={description}
            price={DEFAULT_PRICE}
            featured={DEFAULT_FEATURED}
          />
          <SubmitButton className="mt-8">create product</SubmitButton>
        </FormContainer>
      </div>
    </section>
  );
};
