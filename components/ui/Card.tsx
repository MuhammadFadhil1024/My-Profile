import React from "react";
import Image from "next/image";

interface CardProps {
  title: string;
  image: string;
  link?: string;
}

export default function Card({ title, image, link }: CardProps) {
  return (
    <a
      href={link}
      className="group relative block overflow-hidden rounded-3xl bg-gray-100 aspect-[3/2] sm:aspect-[3/2] shadow-sm hover:shadow-md transition-all duration-300"
    >
      <Image
        src={image}
        alt={title}
        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
        fill
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-16">
        <h3 className="text-xl font-bold text-white tracking-wide">{title}</h3>
      </div>
    </a>
  );
}
