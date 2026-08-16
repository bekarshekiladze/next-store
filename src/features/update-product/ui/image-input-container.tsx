"use client";

import React, { ReactNode, useState } from "react";
import Image from "next/image";
import { FormAction } from "@/shared/components/form-container/model";
import { Button } from "@/shared/components/button";
import {
  FormContainer,
  useFormFieldError,
} from "@/shared/components/form-container";
import { Input } from "@/shared/components/input";
import { SubmitButton } from "@/shared/components/submit-button";

type ImageInputContainerProps = {
  image: string;
  name: string;
  text: string;
  children?: ReactNode;
};

export const ImageInputContainer = ({
  image,
  name,
  text,
  children,
}: ImageInputContainerProps) => {
  const [isUpdateFormVisible, setIsUpdateFormVisible] = useState(false);

  const imageError = useFormFieldError("image");

  return (
    <div className="mb-8">
      <Image
        src={image}
        alt={name}
        width={200}
        height={200}
        className="mb-4 rounded w-[200px] h-[200px] object-cover"
        priority
      />
      <Button
        variant={"outline"}
        size={"sm"}
        onClick={() => setIsUpdateFormVisible(!isUpdateFormVisible)}
      >
        {text}
      </Button>
      {isUpdateFormVisible && (
        <div className="space-y-2 mt-4 max-w-md">
          {children}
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
          <SubmitButton size={"sm"}>{text}</SubmitButton>
        </div>
      )}
    </div>
  );
};
