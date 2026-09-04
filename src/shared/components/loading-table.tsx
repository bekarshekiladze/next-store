import { Skeleton } from "@/shared/ui/skeleton";

export const LoadingTable = ({ rows = 10 }: { rows?: number }) => {
  const tableRows = Array.from({ length: rows }, (_, index) => {
    return (
      <div className="mb-4" key={index}>
        <Skeleton className="rounded w-full h-8" />
      </div>
    );
  });
  return <>{tableRows}</>;
};
