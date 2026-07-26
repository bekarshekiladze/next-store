import { LucideAlignLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { publicLinks, protectedLinks } from "../config/links";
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

export const LinksDropdown = () => {
  const { userId } = auth();
  const isAdmin = userId === process.env.ADMIN_USER_ID;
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
        {/* public links */}
        {publicLinks.map((link) => (
          <DropdownMenuItem key={link.href}>
            <Button asChild variant="link">
              <Link href={link.href} className="w-full capitalize">
                {link.label}
              </Link>
            </Button>
          </DropdownMenuItem>
        ))}
        <SignedIn>
          {/* protected */}
          {protectedLinks.map((link) => {
            if (!isAdmin && link.label === "dashboard") {
              return null;
            }
            return (
              <DropdownMenuItem key={link.href}>
                <Button asChild variant="link">
                  <Link href={link.href} className="w-full capitalize">
                    {link.label}
                  </Link>
                </Button>
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuSeparator />
          {/* signout button */}
          <DropdownMenuItem className="flex justify-center">
            <Button>
              <SignOutLink />
            </Button>
          </DropdownMenuItem>
        </SignedIn>
        <SignedOut>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignInButton mode="modal">
              <Button variant={"ghost"} className="w-full text-left">
                Login
              </Button>
            </SignInButton>
          </DropdownMenuItem>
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
