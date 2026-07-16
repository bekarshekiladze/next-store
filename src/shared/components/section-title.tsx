import React, { ReactNode } from "react";
import { cn } from "../utils";
import { Separator } from "../ui/separator";

type SectionTitleProps = {
  text: ReactNode;
  className?: string;
};

export const SectionTitle = ({ text, className }: SectionTitleProps) => {
  return (
    <div>
      <h2
        className={cn(
          "mb-8 font-medium text-3xl capitalize tracking-wider",
          className,
        )}
      >
        {text}
      </h2>
      <Separator />
    </div>
  );
};
