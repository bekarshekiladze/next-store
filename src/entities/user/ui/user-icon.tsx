import { currentUser } from "@clerk/nextjs/server";
import { LucideUser2 } from "lucide-react";
import Image from "next/image";

export const UserIcon = async () => {
  const user = await currentUser();

  const profileImage = user?.imageUrl;
  console.log(user);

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
