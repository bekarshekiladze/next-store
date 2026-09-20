import { PUBLIC_ROUTE_PATTERNS } from "@/shared/config/route-patterns";

export const isPublicPath = (pathName: string) =>
  PUBLIC_ROUTE_PATTERNS.some((pattern) =>
    new RegExp(`^${pattern}$`).test(pathName),
  );
