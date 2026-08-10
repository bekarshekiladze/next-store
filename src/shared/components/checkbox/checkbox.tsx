import * as React from "react";
import { ComponentPropsWithoutRef } from "react";

import { IFieldProps } from "@/shared/components/field";
import { ITooltipProps, Tooltip } from "@/shared/components/tooltip";
import { Checkbox as ShadCheckbox } from "@/shared/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/shared/ui/field";
import { cn } from "@/shared/utils";

export type ICheckboxProps = ComponentPropsWithoutRef<typeof ShadCheckbox> & {
  fieldProps?: IFieldProps;
  error?: string;
  isShowNative?: boolean;
  tooltip?: ITooltipProps;
  dataTestId?: string;
};

export const Checkbox = ({
  fieldProps,
  error,
  className,
  tooltip,
  dataTestId,
  ...props
}: ICheckboxProps) => {
  const checkbox = (
    <ShadCheckbox className={className} data-testid={dataTestId} {...props} />
  );

  if (!fieldProps && !error) {
    return checkbox;
  }

  const {
    className: fieldClassName,
    label,
    labelClassName,
    description,
    ...restFieldProps
  } = fieldProps ?? {};

  const field = (
    <Field
      className={fieldClassName}
      orientation="horizontal"
      {...restFieldProps}
    >
      {checkbox}
      {(label || description) && (
        <FieldContent>
          {label && (
            <FieldLabel
              className={cn("font-medium text-sm leading-none", labelClassName)}
            >
              {label}
            </FieldLabel>
          )}
          {description && <FieldDescription>{description}</FieldDescription>}
          {error && (
            <FieldDescription error={!!error}>{description}</FieldDescription>
          )}
        </FieldContent>
      )}
    </Field>
  );

  if (!tooltip?.content) {
    return field;
  }

  return <Tooltip {...tooltip}>{field}</Tooltip>;
};
