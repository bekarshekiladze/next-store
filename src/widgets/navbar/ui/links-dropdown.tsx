"use client";

import { LucideAlignLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  useUser,
} from "@clerk/nextjs";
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
import { SignOutLink, useSignOut } from "@/features/sign-out";

export const LinksDropdown = () => {
  const { user, isLoaded } = useUser();
  const { isSigningOut } = useSignOut();
  const isAdminUser = isLoaded && user?.publicMetadata?.role === "admin";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex gap-4 p-1 max-w-[100px]">
          <LucideAlignLeft className="w-6 h-6 shrink-0" />
          <UserIcon isSigningOut={isSigningOut} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-full max-w-48"
        align="end"
        sideOffset={10}
        collisionPadding={16}
      >
        {/* public links */}
        {publicLinks.map((link) => (
          <DropdownMenuItem key={link.href} className="min-w-0">
            <Button
              asChild
              variant="link"
              className="justify-start w-full min-w-0"
            >
              <Link href={link.href} title={link.label} className="min-w-0">
                <span className="flex-1 min-w-0 truncate capitalize">
                  {link.label}
                </span>
              </Link>
            </Button>
          </DropdownMenuItem>
        ))}
        <SignedIn>
          {/* protected */}
          {protectedLinks.map((link) => {
            if (!isAdminUser && link.label === "dashboard") {
              return null;
            }
            return (
              <DropdownMenuItem
                key={link.href}
                className="min-w-0"
                disabled={isSigningOut}
              >
                <Button
                  asChild
                  variant="link"
                  className="justify-start w-full min-w-0"
                >
                  <Link href={link.href} title={link.label} className="min-w-0">
                    <span className="flex-1 min-w-0 truncate capitalize">
                      {link.label}
                    </span>
                  </Link>
                </Button>
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuSeparator />
          {/* signout button */}
          <DropdownMenuItem className="flex justify-center">
            <SignOutLink />
          </DropdownMenuItem>
        </SignedIn>
        <SignedOut>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignInButton mode="modal">
              <Button variant={"ghost"} className="justify-start w-full text-left">
                Login
              </Button>
            </SignInButton>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SignUpButton mode="modal">
              <Button variant={"ghost"} className="justify-start w-full text-left">
                Register
              </Button>
            </SignUpButton>
          </DropdownMenuItem>
        </SignedOut>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
