import { Heart } from "lucide-react";
import React from "react";
import { Button } from "@/shared/components/button";

export const FavoriteToggleButton = ({ productId }: { productId: string }) => {
  return (
    <Button size="icon" variant="outline">
      <Heart />
    </Button>
  );
};
