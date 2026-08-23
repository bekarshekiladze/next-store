import { SignInButton } from "@clerk/nextjs";
import { Heart } from "lucide-react";
import React from "react";
import { Button } from "@/shared/components/button";

export const FavoriteSigninButton = () => {
  return (
    <SignInButton mode="modal">
      <Button
        type="button"
        size={"icon"}
        variant={"outline"}
        className="p-2 cursor-pointer"
        asChild
      >
        <Heart />
      </Button>
    </SignInButton>
  );
};
