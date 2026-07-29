import * as React from "react";
import { ComponentProps } from "react";

import { Field, IFieldProps } from "@/shared/components/field";
import { Textarea as ShadTextarea } from "@/shared/ui/textarea";
import { cn } from "@/shared/utils";

type IProps = ComponentProps<typeof ShadTextarea> & {
  fieldProps?: IFieldProps;
  error?: string;
};

export const Textarea = ({
  fieldProps,
  error,
  className,
  ...props
}: IProps) => (
  <Field error={error} {...fieldProps}>
    <div data-slot="input" className="relative w-full">
      <ShadTextarea
        aria-invalid={!!error}
        className={cn(
          !!error && "border-destructive border border-solid shadow-none",
          !!error &&
            "focus:shadow-danger focus:border-destructive focus-visible:shadow-danger focus-visible:border-destructive",
          className,
        )}
        {...props}
      />
    </div>
  </Field>
);
