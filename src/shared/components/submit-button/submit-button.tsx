import { useFormStatus } from "react-dom";
import { SignInButton } from "@clerk/nextjs";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { LuPen, LuTrash2 } from "react-icons/lu";
import React from "react";
import { Button, TButtonProps } from "../button";

type SubmitButtonProps = TButtonProps;

export const SubmitButton = React.forwardRef<
  HTMLButtonElement,
  SubmitButtonProps
>(({ children, className, ...props }: SubmitButtonProps) => {
  const { pending } = useFormStatus();

  const buttonText = pending ? "please wait" : children;

  return (
    <Button loading={pending} {...props}>
      {buttonText}
    </Button>
  );
});

SubmitButton.displayName = "SubmitButton";
