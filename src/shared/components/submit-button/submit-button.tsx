"use client";
import { useFormStatus } from "react-dom";
import React from "react";
import { Button, TButtonProps } from "../button";

type SubmitButtonProps = TButtonProps;

export const SubmitButton = React.forwardRef<
  HTMLButtonElement,
  SubmitButtonProps
>(({ children, className, ...props }: SubmitButtonProps, ref) => {
  const { pending } = useFormStatus();

  const buttonText = pending ? "please wait" : children;

  return (
    <Button
      ref={ref}
      loading={pending}
      {...props}
      className={className}
      type="submit"
    >
      {buttonText}
    </Button>
  );
});

SubmitButton.displayName = "SubmitButton";
