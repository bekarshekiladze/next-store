import * as React from "react";

import { cn } from "@/shared/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input"> & {
    isError?: boolean;
    leftIcon?: React.ReactNode;
  }
>(({ className, type, isError, leftIcon, ...props }, ref) => {
  const IconWrapper = ({ children }: { children: React.ReactNode }) => (
    <span className="top-1/2 left-2.5 absolute flex justify-center items-center w-4 h-4 text-muted-foreground -translate-y-1/2 shrink-0">
      {children}
    </span>
  );
  return (
    <div data-slot="input" className="relative w-full h-8">
      {leftIcon && <IconWrapper>{leftIcon}</IconWrapper>}
      <input
        type={type}
        className={cn(
          "flex bg-transparent file:bg-transparent disabled:opacity-50 shadow-sm px-3 py-1 border border-input file:border-0 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring w-full h-9 file:font-medium placeholder:text-muted-foreground text-sm file:text-sm transition-colors disabled:cursor-not-allowed",
          leftIcon && "pl-7.5",
          isError &&
            "border-destructive focus:border-destructive focus-visible:border-destructive text-destructive-foreground",
          className,
        )}
        ref={ref}
        {...props}
      />
    </div>
  );
});
Input.displayName = "Input";

export { Input };
