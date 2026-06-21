import { Input } from "@/shared/ui/input";
import React from "react";

export const NavSearch = () => {
  return (
    <Input
      type="search"
      placeholder="search product..."
      className="dark:bg-muted max-w-xs"
    />
  );
};
