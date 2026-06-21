import React from "react";

import { Button as ShadButton, ButtonProps } from "@/shared/ui/button";

export type TButtonProps = ButtonProps;

export const Button = React.forwardRef<HTMLButtonElement, TButtonProps>(
  ({ children, ...props }, ref) => {
    return (
      <ShadButton type="button" ref={ref} {...props}>
        {children}
      </ShadButton>
    );
  },
);

Button.displayName = "Button";
