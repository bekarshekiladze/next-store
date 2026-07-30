import React from "react";
import { faker } from "@faker-js/faker";
import { createProductAction } from "@/features/create-product";
import { Button } from "@/shared/components/button";
import { Input } from "@/shared/components/input";
import { FormContainer } from "@/shared/components/form-container/form-container";

export const AdminCreateProduct = () => {
  const name = faker.commerce.productName();
  const company = faker.company.name();
  const description = faker.lorem.paragraph({ min: 10, max: 12 });

  return (
    <section>
      <h2 className="mb-8 font-semibold text-2xl capitalize">create product</h2>
      <div className="p-8 border rounded-md">
        <FormContainer action={createProductAction}>
          <div className="gap-4 grid md:grid-cols-2 my-4">
            <Input />
          </div>
        </FormContainer>
      </div>
    </section>
  );
};
