"use client";
import { useFormStatus } from "react-dom";
import React from "react";
import { Button, TButtonProps } from "../button";

type SubmitButtonProps = TButtonProps;

export const SubmitButton = React.forwardRef<
  HTMLButtonElement,
  SubmitButtonProps
>(({ children, className, size, ...props }: SubmitButtonProps, ref) => {
  const { pending } = useFormStatus();

  let buttonText;

  if (size === "icon") {
    buttonText = pending ? null : children;
  } else {
    buttonText = pending ? "please wait" : children;
  }

  return (
    <Button
      ref={ref}
      loading={pending}
      {...props}
      className={className}
      type="submit"
      size={size}
    >
      {buttonText}
    </Button>
  );
});

SubmitButton.displayName = "SubmitButton";
