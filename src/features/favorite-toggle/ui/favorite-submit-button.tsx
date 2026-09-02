"use client";

import React from "react";
import { Heart } from "lucide-react";
import { SubmitButton } from "@/shared/components/submit-button";
import { cn } from "@/shared/utils";

export const FavoriteSubmitButton = ({
  isFavorite,
}: {
  isFavorite: boolean;
}) => {
  return (
    <SubmitButton
      size={"icon"}
      variant={"outline"}
      className="p-2 cursor-pointer"
    >
      <Heart className={cn(isFavorite && "fill-red-500 text-red-500")} />
    </SubmitButton>
  );
};
