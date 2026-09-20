"use client";

import { useSignOut } from "../model/sign-out-context";
import { Button } from "@/shared/components/button";

export const SignOutLink = () => {
  const { logout, isSigningOut } = useSignOut();

  return (
    <Button
      className="w-full text-left capitalize"
      onClick={logout}
      loading={isSigningOut}
    >
      logout
    </Button>
  );
};
