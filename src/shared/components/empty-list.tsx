import React from "react";
import { cn } from "../utils";

type EmptyListProps = {
  heading?: string;
  className?: string;
};

export const EmptyList = ({
  heading = "No items found.",
  className,
}: EmptyListProps) => {
  return <h2 className={cn("text-xl", className)}>{heading}</h2>;
};
