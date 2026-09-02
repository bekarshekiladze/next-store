"use client";

import { SignInButton } from "@clerk/nextjs";
import React from "react";
import { Button } from "@/shared/components/button";

export const CartSigninButton = () => {
  return (
    <SignInButton mode="modal">
      <Button type="button" className="mt-8 capitalize">
        add to cart
      </Button>
    </SignInButton>
  );
};
