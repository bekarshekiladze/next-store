"use client";

import React, {
  ComponentPropsWithoutRef,
  ForwardedRef,
  forwardRef,
  ReactNode,
} from "react";

import { Field, IFieldProps } from "@/shared/components/field";
import {
  Select as ShadSelect,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

export interface ISelectItem<R = string> {
  label: string;
  labelContent?: ReactNode;
  value: R;
  disabled?: boolean;
  isTitle?: boolean;
  group?: string;
  className?: string;
  icon?: ReactNode;
}

export interface ISelectProps<R extends string | number> extends Omit<
  ComponentPropsWithoutRef<typeof ShadSelect>,
  "value" | "onValueChange"
> {
  fieldProps?: IFieldProps;
  error?: string;
  options: ISelectItem<R>[];
  placeholder?: string;
  value?: R;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  contentPortalled?: boolean;
  onChange?: (value: R, option: ISelectItem<R>) => void;
  renderGroupLabel?: (group: string) => React.ReactNode;
  isOptionsParentWidth?: boolean;
  isShowErrorsMsg?: boolean;
}

const SelectComponentInner = <R extends string | number>(
  {
    fieldProps,
    value,
    options,
    placeholder,
    error,
    className,
    triggerClassName,
    contentClassName,
    contentPortalled = true,
    onChange,
    renderGroupLabel,
    isOptionsParentWidth = false,
    isShowErrorsMsg = true,
    ...props
  }: ISelectProps<R>,
  ref: ForwardedRef<HTMLButtonElement>,
) => {
  const ungroupedOptions = options.filter((option) => !option.group);
  const groupedOptions = options.reduce((groups, option) => {
    if (!option.group) {
      return groups;
    }

    const items = groups.get(option.group) ?? [];
    items.push(option);
    groups.set(option.group, items);

    return groups;
  }, new Map<string, ISelectItem<R>[]>());

  const renderOption = ({
    value,
    label,
    disabled,
    isTitle,
    className: itemClassName,
    icon,
  }: ISelectItem<R>) => (
    <SelectItem
      value={String(value)}
      key={String(value)}
      disabled={disabled || isTitle}
      className={itemClassName}
      title={label}
      icon={icon}
    >
      {label}
    </SelectItem>
  );

  const handleValueChange = (newValue: string) => {
    if (onChange) {
      const selectedOption = options.find(
        (opt) => String(opt.value) === newValue,
      );
      if (selectedOption) {
        onChange(selectedOption.value, selectedOption);
      }
    }
  };

  return (
    <Field
      {...fieldProps}
      error={isShowErrorsMsg ? error : ""}
      className={className}
    >
      <ShadSelect
        onValueChange={handleValueChange}
        value={
          value !== undefined && value !== null ? String(value) : undefined
        }
        {...props}
      >
        <SelectTrigger
          ref={ref}
          isError={!!error}
          className={triggerClassName}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          isParentWidth={isOptionsParentWidth}
          portalled={contentPortalled}
          className={contentClassName}
        >
          {ungroupedOptions.map(renderOption)}
          {Array.from(groupedOptions.entries()).map(([group, groupOptions]) => (
            <SelectGroup key={group}>
              <SelectLabel>{renderGroupLabel?.(group) ?? group}</SelectLabel>
              {groupOptions.map(renderOption)}
            </SelectGroup>
          ))}
        </SelectContent>
      </ShadSelect>
    </Field>
  );
};

const SelectComponent = forwardRef(SelectComponentInner) as <
  R extends string | number,
>(
  props: ISelectProps<R> & { ref?: ForwardedRef<HTMLButtonElement> },
) => React.ReactElement;

export const Select = SelectComponent;
