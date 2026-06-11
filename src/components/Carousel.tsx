"use client";

import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay'

interface CarouselProps {
  children: React.ReactNode[]; // Array element yang mau di-slide
  options?: any; // Opsi tambahan (loop, align, dll)
  className?: string;
}

export default function Carousel({ children, options = { loop: true }, className = "" }: CarouselProps) {
  // Setup Hook Embla
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);
//   const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay()])

  // Fungsi Navigasi
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    // Wrapper Utama (Relative agar tombol navigasi bisa absolute)
    <div className={`relative group ${className}`}>
      
      {/* Viewport (Area yang terlihat) */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Container (Flex memanjang ke samping) */}
        <div className="flex touch-pan-y">
          {children.map((slide, index) => (
            // Slide Item (min-w-0 agar flexbox tidak overflow, flex-full agar 1 slide 1 layar)
            <div className="flex-[0_0_100%] min-w-0 pl-4 relative" key={index}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      {/* --- Tombol Navigasi (Hanya muncul saat hover di Desktop) --- */}
      
      {/* Tombol Kiri */}
      <button
        onClick={scrollPrev}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        aria-label="Previous Slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Tombol Kanan */}
      <button
        onClick={scrollNext}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        aria-label="Next Slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

    </div>
  );
}