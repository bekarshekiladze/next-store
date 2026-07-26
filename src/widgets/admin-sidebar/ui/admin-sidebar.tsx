"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { adminLinks } from "@/widgets/navbar/config/links";
import { Button } from "@/shared/components/button";

export const AdminSidebar = () => {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <aside>
      {adminLinks.map((link) => {
        const isActivePage = pathname === link.href;
        const variant = isActivePage ? "default" : "ghost";

        return (
          <Button
            key={link.href}
            asChild
            variant={variant}
            className="justify-start mb-2 w-full font-normal capitalize"
          >
            <Link href={link.href}>{link.label}</Link>
          </Button>
        );
      })}
    </aside>
  );
};
