"use client";

import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { useToast } from "@/shared/ui/use-toast";

export const SignOutLink = () => {
  const { toast } = useToast();
  const handleLogout = () => {
    toast({ description: "Logout Successful" });
  };

  return (
    <SignOutButton>
      <Link
        href={"/"}
        className="w-full text-left capitalize"
        onClick={handleLogout}
      >
        logout
      </Link>
    </SignOutButton>
  );
};
