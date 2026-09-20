"use client";

import { useClerk } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { createContext, ReactNode, useContext, useState } from "react";
import { useToast } from "@/shared/ui/use-toast";
import { isPublicPath } from "../utils";

const SignoutContext = createContext<{
  logout: () => void;
  isSigningOut: boolean;
} | null>(null);

export const SignOutProvider = ({ children }: { children: ReactNode }) => {
  const { signOut } = useClerk();
  const pathName = usePathname();
  const { toast } = useToast();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const logout = async () => {
    setIsSigningOut(true);
    try {
      await signOut({
        redirectUrl: pathName && isPublicPath(pathName) ? pathName : "/",
      });
      toast({ description: "Logout Successful" });
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <SignoutContext.Provider value={{ isSigningOut, logout }}>
      {children}
    </SignoutContext.Provider>
  );
};

export const useSignOut = () => {
  const ctx = useContext(SignoutContext);
  if (!ctx) {
    throw new Error(
      `${useSignOut.name} must be used inside ${SignOutProvider.name}`,
    );
  }
  return ctx;
};
