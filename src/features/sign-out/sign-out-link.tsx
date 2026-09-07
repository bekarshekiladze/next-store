"use client";

import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useToast } from "@/shared/ui/use-toast";
import { Button } from "@/shared/components/button";

export const SignOutLink = () => {
  const pathName = usePathname();
  console.log(pathName);

  const { toast } = useToast();
  const handleLogout = () => {
    toast({ description: "Logout Successful" });
  };

  return (
    <SignOutButton redirectUrl={pathName ?? "/"}>
      <Button className="w-full text-left capitalize" onClick={handleLogout}>
        logout
      </Button>
    </SignOutButton>
  );
};
