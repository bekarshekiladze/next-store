import React from "react";
import { Input } from "@/shared/ui/input";

export const NavSearch = () => {
  return (
    <Input
      type="search"
      placeholder="search product..."
      className="dark:bg-muted max-w-xs"
    />
  );
};
