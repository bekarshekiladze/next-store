import React from "react";
import { Select } from "@/shared/components/select";

type RangeInputProps = {
  name: string;
  labelText?: string;
};

export const RatingInput = ({ name, labelText }: RangeInputProps) => {
  const numbers = Array.from({ length: 5 }, (_, i) => {
    const value = i + 1;
    return value.toString();
  }).reverse();

  return (
    <div className="mb-2 max-w-xs">
      <Select
        name={name}
        options={numbers.map((item) => ({ label: item, value: item }))}
        defaultValue={numbers[0]}
        fieldProps={{ label: labelText, labelClassName: "capitalize" }}
      />
    </div>
  );
};
