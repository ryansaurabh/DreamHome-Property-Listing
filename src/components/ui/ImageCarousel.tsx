"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

interface ImageCarouselProps {
  images: string[];
  alt: string;
  aspectRatio?: string;
  showNavigation?: boolean;
  autoplay?: boolean;
  className?: string;
}

export default function ImageCarousel({
  images,
  alt,
  aspectRatio = "aspect-[4/3]",
  showNavigation = true,
  autoplay = false,
  className,
}: ImageCarouselProps) {
  return (
    <div className={className}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={showNavigation}
        pagination={{ clickable: true }}
        autoplay={autoplay ? { delay: 4000, disableOnInteraction: true } : false}
        loop={images.length > 1}
        className="h-full w-full"
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            <div className={`relative w-full ${aspectRatio}`}>
              <Image
                src={src}
                alt={`${alt} - Image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
