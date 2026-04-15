"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function PhotoGallery({ images, alt }: { images: string[]; alt: string }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-4 gap-2 overflow-hidden rounded-2xl">
        {/* Main image */}
        <div
          className="col-span-4 cursor-pointer md:col-span-2 md:row-span-2"
          onClick={() => openLightbox(0)}
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full">
            <Image
              src={images[0]}
              alt={`${alt} - Main`}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Secondary images */}
        {images.slice(1, 5).map((src, index) => (
          <div
            key={index}
            className="relative hidden cursor-pointer md:block"
            onClick={() => openLightbox(index + 1)}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={src}
                alt={`${alt} - ${index + 2}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="25vw"
              />
              {index === 3 && images.length > 5 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <span className="text-lg font-bold text-white">
                    +{images.length - 5} photos
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Mobile: show all photos count */}
        <button
          onClick={() => openLightbox(0)}
          className="col-span-4 rounded-lg bg-gray-100 py-2 text-sm font-medium text-muted md:hidden"
        >
          View all {images.length} photos
        </button>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={images.map((src) => ({ src }))}
      />
    </>
  );
}
