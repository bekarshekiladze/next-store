import React from "react";
import { Copy } from "lucide-react";
import { Button } from "../button";
import { useToast } from "@/shared/ui/use-toast";
import { cn } from "@/shared/utils";

type CopyButtonProps = {
  url: string;
  successMessage?: string;
  className?: string;
};

export const CopyButton = ({
  url,
  successMessage,
  className,
}: CopyButtonProps) => {
  const { toast } = useToast();
  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    if (successMessage) {
      toast({ description: successMessage });
    }
  };

  return (
    <Button size={"icon"} onClick={handleCopy} className={className}>
      <Copy />
    </Button>
  );
};
