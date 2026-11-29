"use client";

import Image from "next/image";
import { useState } from "react";

interface ProjectGalleryModalProps {
  images: string[];
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectGalleryModal({
  images,
  title,
  isOpen,
  onClose,
}: ProjectGalleryModalProps) {
  const [current, setCurrent] = useState(0);

  if (!isOpen) return null;

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const next = () => {
    setCurrent((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      className="fixed inset-0 z-999 bg-black/90 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="relative w-[95%] h-[90%]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cerrar */}
        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            z-20
            w-10
            h-10
            rounded-full
            bg-black/60
            text-white
          "
        >
          ✕
        </button>

        {/* Imagen */}
        <Image
          src={images[current]}
          alt={title}
          fill
          sizes="100vw"
          className="object-contain"
        />

        {/* Flecha izquierda */}
        <button
          onClick={prev}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            z-20
            w-12
            h-12
            rounded-full
            bg-black/60
            text-white
          "
        >
          ←
        </button>

        {/* Flecha derecha */}
        <button
          onClick={next}
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            z-20
            w-12
            h-12
            rounded-full
            bg-black/60
            text-white
          "
        >
          →
        </button>

        {/* Contador */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white bg-black/60 px-4 py-2 rounded">
          {current + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}