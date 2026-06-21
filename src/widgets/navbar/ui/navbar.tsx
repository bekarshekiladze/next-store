import { Container } from "@/shared/components/container";
import React from "react";
import { NavSearch } from "./nav-search";
import { CartButton } from "@/features/cart-navigation";
import { DarkMode } from "@/features/theme-switcher";
import { LinksDropdown } from "./links-dropdown";
import { Logo } from "./logo";

export const Navbar = () => {
  return (
    <nav className="border-b">
      <Container className="flex sm:flex-row flex-col flex-wrap sm:justify-between sm:items-center py-8">
        <Logo />
        <NavSearch />
        <div className="flex items-center gap-4">
          <CartButton />
          <DarkMode />
          <LinksDropdown />
        </div>
      </Container>
    </nav>
  );
};
