import { cn } from "@/shared/utils";
import React, { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={cn("mx-auto px-8 max-w-6xl xl:max-w-7xl", className)}>
      {children}
    </div>
  );
};
