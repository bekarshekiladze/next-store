import { LucideAlignLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUp,
  SignUpButton,
} from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Button } from "@/shared/components/button";
import { UserIcon } from "@/entities/user/ui/user-icon";
import { SignOutLink } from "@/features/sign-out/sign-out-link";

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
          <UserIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="flex flex-col gap-2 w-full max-w-40"
        align="end"
        sideOffset={10}
        collisionPadding={16}
      >
        <SignedIn>
          {links.map((link) => (
            <DropdownMenuItem key={link.href}>
              <Button asChild variant="link">
                <Link href={link.href} className="w-full capitalize">
                  {link.label}
                </Link>
              </Button>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="flex justify-center">
            <Button>
              <SignOutLink />
            </Button>
          </DropdownMenuItem>
        </SignedIn>
        <SignedOut>
          <DropdownMenuItem>
            <SignInButton mode="modal">
              <Button variant={"ghost"} className="w-full text-left">
                Login
              </Button>
            </SignInButton>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignUpButton mode="modal">
              <Button variant={"ghost"} className="w-full text-left">
                Register
              </Button>
            </SignUpButton>
          </DropdownMenuItem>
        </SignedOut>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
