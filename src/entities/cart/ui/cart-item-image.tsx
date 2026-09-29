import Image from "next/image";
import { cn } from "@/shared/utils";

type CartItemsProps = {
  image: string;
  name: string;
  className?: string;
};

export const CartItemImage = ({ image, name, className }: CartItemsProps) => {
  return (
    <div className={cn("relative w-24 sm:w-32 h-24 sm:h-32", className)}>
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="rounded-md w-full object-cover"
      />
    </div>
  );
};
