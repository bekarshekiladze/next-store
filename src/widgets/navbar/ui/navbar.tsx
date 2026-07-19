import React, { Suspense } from "react";
import { NavSearch } from "./nav-search";
import { LinksDropdown } from "./links-dropdown";
import { Logo } from "./logo";
import { Container } from "@/shared/components/container";
import { CartButton } from "@/features/cart-navigation";
import { DarkMode } from "@/features/theme-switcher";

export const Navbar = () => {
  return (
    <nav className="border-b">
      <Container className="flex sm:flex-row flex-col flex-wrap sm:justify-between sm:items-center gap-4 py-8">
        <div className="flex flex-grow flex-grow-1 gap-4">
          <Logo />
          <div className="flex flex-1 justify-center">
            <Suspense>
              <NavSearch />
            </Suspense>
          </div>
        </div>
        <div className="flex items-center self-center gap-4">
          <CartButton />
          <DarkMode />
          <LinksDropdown />
        </div>
      </Container>
    </nav>
  );
};
