"use client";

import Image from "next/image";
import { useState } from "react";

interface ProjectCarouselProps {
  images: string[];
  title: string;
}

export default function ProyectoCarrusel({
  images,
  title,
}: ProjectCarouselProps) {
  const [current, setCurrent] = useState(0);

  const previousImage = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative h-72 overflow-hidden">
      <Image
        src={images[current]}
        alt={`${title}-${current}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="
    object-contain
    bg-slate-950
  "
      />

      {/* Flecha izquierda */}
      {images.length > 1 && (
        <button
          onClick={previousImage}
          className="
            absolute
            left-2
            top-1/2
            -translate-y-1/2
            bg-black/60
            hover:bg-black/80
            w-8
            h-8
            rounded-full
            text-white
          "
        >
          ←
        </button>
      )}

      {/* Flecha derecha */}
      {images.length > 1 && (
        <button
          onClick={nextImage}
          className="
            absolute
            right-2
            top-1/2
            -translate-y-1/2
            bg-black/60
            hover:bg-black/80
            w-8
            h-8
            rounded-full
            text-white
          "
        >
          →
        </button>
      )}

      {/* Indicadores */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === current ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
