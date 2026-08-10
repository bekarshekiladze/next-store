"use client";

import * as React from "react";
import { ComponentProps, forwardRef, ReactNode } from "react";
import { Field, IFieldProps } from "@/shared/components/field";
import { Input as ShadInput } from "@/shared/ui/input";

type IProps = ComponentProps<"input"> & {
  fieldProps?: IFieldProps;
  error?: string;
  isShowErrorsMsg?: boolean;
  isLowerCase?: boolean;
  leftIcon?: ReactNode;
  inputClassName?: string;
};

export const Input = forwardRef<HTMLInputElement, IProps>(
  (
    {
      fieldProps,
      error,
      onChange,
      isShowErrorsMsg = true,
      isLowerCase,
      className,
      inputClassName,
      required,
      type,
      ...props
    },
    ref,
  ) => (
    <Field
      {...fieldProps}
      error={isShowErrorsMsg ? error : ""}
      description={error ? undefined : fieldProps?.description}
      required={fieldProps?.required ?? required}
      className={className}
    >
      <ShadInput
        type={type}
        ref={ref}
        required={fieldProps?.required ?? required}
        onChange={(e) => {
          if (type !== "file") {
            e.target.value = e.target.value
              .replace(/^\s+/, "")
              .replace(/\s{2,}/g, " ");
            if (isLowerCase) {
              e.target.value = e.target.value.toLowerCase();
            }
          }
          onChange?.(e);
        }}
        isError={!!error}
        className={inputClassName}
        {...props}
      />
    </Field>
  ),
);

Input.displayName = "Input";
