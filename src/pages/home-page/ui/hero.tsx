import React from "react";
import Link from "next/link";
import { HeroCarousel } from "./hero-carousel";
import { Button } from "@/shared/components/button";

export const Hero = () => {
  return (
    <section className="items-center gap-24 grid grid-cols-1 lg:grid-cols-2">
      <div>
        <h1 className="max-w-2xl font-bold text-4xl sm:text-6xl tracking-tight">
          We are changing the way people shop
        </h1>
        <p className="mt-8 max-w-xl text-muted-foreground text-lg leading-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque et
          voluptas saepe in quae voluptate, laborum maiores possimus illum
          reprehenderit aut delectus veniam cum perferendis unde sint doloremque
          non nam.
        </p>
        <Button asChild size="lg" className="mt-10">
          <Link href="/products">Our Products</Link>
        </Button>
      </div>
      <HeroCarousel />
    </section>
  );
};
