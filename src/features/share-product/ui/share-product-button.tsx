"use client";

import React from "react";
import { LucideShare2 } from "lucide-react";
import {
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookMessengerIcon,
  FacebookMessengerShareButton,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  XIcon,
  XShareButton,
} from "react-share";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Button } from "@/shared/components/button";
import { CopyButton } from "@/shared/components/copy-button";

type ShareProductButtonProps = {
  productId: string;
  name: string;
};

export const ShareProductButton = ({
  productId,
  name,
}: ShareProductButtonProps) => {
  const url = process.env.NEXT_PUBLIC_WEBSITE_URL;
  const shareLink = `${url}/products/${productId}`;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant={"outline"} size={"icon"}>
          <LucideShare2 />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="flex justify-center items-center gap-x-2 w-full">
        <XShareButton url={shareLink} title={name}>
          <XIcon size={32} round />
        </XShareButton>
        <LinkedinShareButton url={shareLink} title={name}>
          <LinkedinIcon size={32} round />
        </LinkedinShareButton>
        <EmailShareButton url={shareLink} title={name}>
          <EmailIcon size={32} round />
        </EmailShareButton>
        <FacebookShareButton url={shareLink} title={name}>
          <FacebookIcon size={32} round />
        </FacebookShareButton>
        <CopyButton
          url={shareLink}
          successMessage="Link copied to clipboard"
          className="rounded-full"
        />
      </PopoverContent>
    </Popover>
  );
};
