import { CodeXml } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "@/shared/components/button";

export const Logo = () => {
  return (
    <Button size={"icon"} asChild>
      <Link href="/">
        <CodeXml />
      </Link>
    </Button>
  );
};
