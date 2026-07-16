"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";
import { Button } from "@/shared/components/button";

export const DarkMode = () => {
  const { setTheme } = useTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="p-1 w-full" variant="outline" size="icon">
          <SunIcon className="w-[1.2rem] h-[1.2rem] rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all" />
          <MoonIcon className="absolute w-[1.2rem] h-[1.2rem] rotate-90 dark:rotate-0 scale-0 dark:scale-100 transition-all" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="bg-background shadow-md p-1 border-border border-solid"
        align="center"
      >
        <DropdownMenuItem
          className="outline-none"
          onClick={() => setTheme("light")}
        >
          <Button className="w-full" variant={"ghost"}>
            Light
          </Button>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="outline-none"
          onClick={() => setTheme("dark")}
        >
          <Button className="w-full" variant={"ghost"}>
            Dark
          </Button>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="outline-none"
          onClick={() => setTheme("system")}
        >
          <Button variant={"ghost"}>System</Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
