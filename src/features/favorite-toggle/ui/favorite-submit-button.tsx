"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { Heart } from "lucide-react";
import { SubmitButton } from "@/shared/components/submit-button";
import { cn } from "@/shared/utils";

export const FavoriteSubmitButton = ({
  isFavorite,
}: {
  isFavorite: boolean;
}) => {
  const { pending } = useFormStatus();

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
