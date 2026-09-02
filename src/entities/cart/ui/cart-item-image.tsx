import Image from "next/image";

type CartItemsProps = {
  image: string;
  name: string;
};

export const CartItemImage = ({ image, name }: CartItemsProps) => {
  return (
    <div className="relative w-24 sm:w-32 h-24 sm:h-32">
      <Image
        src={image}
        alt={"name"}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="rounded-md w-full object-cover"
      />
    </div>
  );
};
