import React from "react";
import { LoadingCircleIcon } from "../ui/icons";

export const LoadingSpinner = () => {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex justify-center pt-12"
    >
      <div className="w-8 h-8 text-muted-foreground">
        <LoadingCircleIcon />
      </div>
    </div>
  );
};
