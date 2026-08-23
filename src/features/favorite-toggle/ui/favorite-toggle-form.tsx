"use client";

import { usePathname } from "next/navigation";
import React from "react";
import { toggleFavoriteAction } from "../api";
import { FavoriteSubmitButton } from "./favorite-submit-button";
import { FormContainer } from "@/shared/components/form-container";

type FavoriteToggleFormProps = {
  productId: string;
  favoriteId: string | null;
};

export const FavoriteToggleForm = ({
  productId,
  favoriteId,
}: FavoriteToggleFormProps) => {
  const pathname = usePathname();
  if (!pathname) {
    return null;
  }
  const toggleAction = toggleFavoriteAction.bind(null, {
    productId,
    favoriteId,
    pathname,
  });
  return (
    <FormContainer action={toggleAction} initialState={{ message: "" }}>
      <FavoriteSubmitButton isFavorite={!!favoriteId} />
    </FormContainer>
  );
};
