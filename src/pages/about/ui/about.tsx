import React from "react";

export const About = async () => {
  return (
    <section>
      <h1 className="flex flex-wrap justify-center items-center gap-2 sm:gap-x-6 font-bold text-4xl sm:text-6xl leading-none tracking-wide">
        We love
        <span className="bg-primary px-4 py-2 rounded-lg text-white tracking-widest">
          store
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-muted-foreground text-lg leading-8 tracking-wide">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic
        distinctio ducimus temporibus nobis autem laboriosam repellat, magni
        fugiat minima excepturi neque, tenetur possimus nihil atque! Culpa nulla
        labore nam?
      </p>
    </section>
  );
};
