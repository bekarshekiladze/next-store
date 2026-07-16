import { Button } from "@/shared/components/button";
import { DropdownMenu, DropdownMenuContent } from "@/shared/ui/dropdown-menu";
import {
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { LucideAlignLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

type NavLink = {
  href: string;
  label: string;
};

export const links: NavLink[] = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/products", label: "products" },
  { href: "/favorites", label: "favorites" },
  { href: "/cart", label: "cart" },
  { href: "/orders", label: "orders" },
];

export const LinksDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex gap-4 p-1 max-w-[100px]">
          <LucideAlignLeft className="w-6 h-6" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="flex flex-col gap-2 w-full max-w-40"
        align="end"
        sideOffset={10}
        collisionPadding={16}
      >
        {links.map((link) => (
          <DropdownMenuItem key={link.href}>
            <Button asChild variant="link">
              <Link href={link.href} className="w-full capitalize">
                {link.label}
              </Link>
            </Button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
