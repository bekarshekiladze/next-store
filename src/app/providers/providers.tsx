"use client";

import { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "@/shared/ui/toaster";

export const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <ClerkProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </ThemeProvider>
    </ClerkProvider>
  );
};
