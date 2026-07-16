import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/ui/carousel";

import hero1 from "@/shared/assets/images/hero1.jpg";
import hero2 from "@/shared/assets/images/hero2.jpg";
import hero3 from "@/shared/assets/images/hero3.jpg";
import hero4 from "@/shared/assets/images/hero4.jpg";
import { Card, CardContent } from "@/shared/ui/card";
import Image from "next/image";

const carouselImages = [hero1, hero2, hero3, hero4];

export const HeroCarousel = () => {
  return (
    <div className="hidden lg:block">
      <Carousel>
        <CarouselContent>
          {carouselImages.map((image, index) => {
            return (
              <CarouselItem key={index}>
                <Card>
                  <CardContent className="p-2">
                    <Image
                      src={image}
                      alt="hero"
                      className="rounded-md w-full h-[24rem] object-cover"
                    />
                  </CardContent>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};
