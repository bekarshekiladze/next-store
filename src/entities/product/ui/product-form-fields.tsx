"use client";

import { Checkbox } from "@/shared/components/checkbox";
import { Input } from "@/shared/components/input";
import { Textarea } from "@/shared/components/textarea";
import { useFormFieldError } from "@/shared/components/form-container";

type ProductFormFieldsProps = {
  name: string;
  company: string;
  description: string;
  price: number;
  featured: boolean;
  isImageInput?: boolean;
};

export const ProductFormFields = ({
  name,
  company,
  description,
  price,
  featured,
  isImageInput = true,
}: ProductFormFieldsProps) => {
  const imageError = useFormFieldError("image");

  return (
    <>
      <div className="gap-4 grid md:grid-cols-2 my-4">
        <Input
          type="text"
          name="name"
          fieldProps={{
            label: "product name",
            labelClassName: "capitalize",
          }}
          defaultValue={name}
          error={useFormFieldError("name")}
        />

        <Input
          type="text"
          name="company"
          fieldProps={{
            label: "company",
            labelClassName: "capitalize",
          }}
          defaultValue={company}
          error={useFormFieldError("company")}
        />
        <Input
          type="number"
          name="price"
          fieldProps={{
            label: "Price ($)",
            labelClassName: "capitalize",
          }}
          defaultValue={price}
          error={useFormFieldError("price")}
        />
        {isImageInput && (
          <Input
            type="file"
            name="image"
            accept="image/*"
            fieldProps={{
              label: "image",
              labelClassName: "capitalize",
            }}
            error={imageError}
          />
        )}
      </div>
      <Textarea
        name="description"
        fieldProps={{
          label: "product description",
          labelClassName: "capitalize",
          className: "",
        }}
        defaultValue={description}
        className="[scrollbar-width:none]"
        rows={5}
        error={useFormFieldError("description")}
      />
      <div className="mt-6">
        <Checkbox
          defaultChecked={featured}
          name="featured"
          fieldProps={{ label: "featured", labelClassName: "capitalize" }}
          error={useFormFieldError("featured")}
        />
      </div>
    </>
  );
};
