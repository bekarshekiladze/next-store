import React from "react";
import { Label } from "@/shared/ui/label";
import { Input as ShadInput } from "@/shared/ui/input";

type InputProps = {
  name: string;
  type: string;
  label?: string;
  defaultValue?: string;
  placeholder?: string;
};

export const Input = ({
  name,
  type,
  label,
  defaultValue,
  placeholder,
}: InputProps) => {
  return (
    <div className="mb-2">
      {label && (
        <Label htmlFor="name" className="capitalize">
          {label}
        </Label>
      )}
      <ShadInput
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
      />
    </div>
  );
};
