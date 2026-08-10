import React, { ComponentProps, forwardRef, ReactNode } from "react";

import {
  Field as ShadField,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/shared/ui/field";
import { cn } from "@/shared/utils";

export interface IFieldProps {
  label?: ReactNode;
  required?: boolean;
  children?: ReactNode;
  description?: string;
  error?: string;
  className?: string;
  orientation?: ComponentProps<typeof ShadField>["orientation"];
  labelClassName?: string;
}

export const Field = forwardRef<HTMLDivElement, IFieldProps>(
  (
    {
      label,
      required,
      labelClassName,
      children,
      error,
      description,
      className,
      orientation,
    }: IFieldProps,
    ref,
  ) => (
    <ShadField
      ref={ref}
      className={cn("min-w-0", className)}
      orientation={orientation}
    >
      {label && (
        <FieldLabel
          className={cn(
            orientation === "horizontal" && "shrink-0 w-1/4",
            labelClassName,
          )}
        >
          {label}
          {required && (
            <span className="text-destructive" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </FieldLabel>
      )}
      <div
        className={cn(
          "flex flex-1 gap-3 w-full min-w-0",
          orientation === "horizontal" ? "flex-row items-center" : "flex-col",
        )}
      >
        {children}
      </div>
      {description && !error && (
        <FieldDescription>{description}</FieldDescription>
      )}
      {error && <FieldError>{error}</FieldError>}
    </ShadField>
  ),
);

Field.displayName = "Field";
