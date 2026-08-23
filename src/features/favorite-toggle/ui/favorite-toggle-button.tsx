import { Heart } from "lucide-react";
import React from "react";
import { auth } from "@clerk/nextjs/server";
import { fetchFavoriteId } from "../api/fetchFavoriteId";
import { FavoriteSigninButton } from "./favorite-signin-button";
import { FavoriteToggleForm } from "./favorite-toggle-form";

export const FavoriteToggleButton = async ({
  productId,
}: {
  productId: string;
}) => {
  const { userId } = auth();

  if (!userId) {
    return <FavoriteSigninButton />;
  }

  const favoriteId = await fetchFavoriteId(productId);

  return (
    <FavoriteToggleForm
      favoriteId={favoriteId}
      productId={productId}
    ></FavoriteToggleForm>
  );
};
