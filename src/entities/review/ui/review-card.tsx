import { Rating } from "@/shared/components/rating";
import Image from "next/image";
import React, { ReactNode } from "react";
import { Comment } from "./comment";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";

export type ReviewCardProps = {
  comment: string;
  rating: number;
  name: string;
  image: string;
  children?: ReactNode;
};

export const ReviewCard = ({
  comment,
  rating,
  name,
  image,
  children,
}: ReviewCardProps) => {
  return (
    <Card className="relative">
      <CardHeader>
        <div className="flex items-center">
          <Image
            src={image}
            alt={name}
            width={48}
            height={48}
            className="rounded-full w-12 h-12 object-cover"
          />
          <div className="ml-4">
            <h3 className="mb-1 font-bold text-sm capitalize">{name}</h3>
            <Rating rating={rating} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Comment comment={comment} />
      </CardContent>
      {/* children  */}
      <div className="top-3 right-3 absolute">{children}</div>
    </Card>
  );
};
