"use client";

import { useUser } from "@clerk/nextjs";
import { LucideUser2 } from "lucide-react";
import Image from "next/image";
import { Skeleton } from "@/shared/ui/skeleton";

export const UserIcon = ({ isSigningOut = false }) => {
  const { user, isLoaded } = useUser();

  if (!isLoaded || isSigningOut)
    return <Skeleton className="bg-primary rounded-full w-6 h-6 text-white" />;

  const profileImage = user?.imageUrl;

  if (profileImage) {
    return (
      <Image
        src={profileImage}
        alt={"profile image"}
        width={24}
        height={24}
        className="rounded-full object-cover"
      />
    );
  }

  return <LucideUser2 className="bg-primary rounded-full w-6 h-6 text-white" />;
};
