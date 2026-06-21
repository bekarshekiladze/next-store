import React, { ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import {
  Tooltip as ShadTooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui/tooltip";

export interface ITooltipProps extends TooltipPrimitive.TooltipProps {
  children?: ReactNode;
  content?: ReactNode;
  side?: TooltipPrimitive.TooltipContentProps["side"];
  sideOffset?: TooltipPrimitive.TooltipContentProps["sideOffset"];
  align?: TooltipPrimitive.TooltipContentProps["align"];
  contentClassName?: string;
}

export const Tooltip = ({
  children,
  content,
  side,
  sideOffset,
  align,
  contentClassName,
  ...rootProps
}: ITooltipProps) => {
  return (
    <ShadTooltip {...rootProps}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      {content && (
        <TooltipContent
          side={side}
          sideOffset={sideOffset}
          align={align}
          className={contentClassName}
        >
          {content}
        </TooltipContent>
      )}
    </ShadTooltip>
  );
};
