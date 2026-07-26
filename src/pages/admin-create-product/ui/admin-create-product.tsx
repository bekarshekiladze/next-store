import React from "react";
import { faker } from "@faker-js/faker";
import { createProductAction } from "@/features/create-product";
import { Button } from "@/shared/components/button";
import { Input } from "@/shared/components/input";

export const AdminCreateProduct = () => {
  const name = faker.commerce.productName();
  const company = faker.company.name();
  const description = faker.lorem.paragraph({ min: 10, max: 12 });

  return (
    <section>
      <h2 className="mb-8 font-semibold text-2xl capitalize">create product</h2>
      <div className="p-8 border rounded-md">
        <form action={createProductAction}>
          <Input
            type="text"
            name="name"
            label="product name"
            defaultValue={name}
          />
          <Button type="submit" size="lg">
            submit
          </Button>
        </form>
      </div>
    </section>
  );
};
