'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ScreenshotsGalleryProps {
  images: string[];
}

export default function ScreenshotsGallery({ images }: ScreenshotsGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340; // Width of one screenshot + gap
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="screenshots" className="mb-12 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight">
          Screenshots
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </button>
        </div>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
      >
        {images.map((image: string, index: number) => (
          <div 
            key={index} 
            className="flex-shrink-0 w-[320px] aspect-video relative overflow-hidden rounded-2xl border border-gray-100 shadow-sm group"
          >
            <Image
              src={image}
              alt={`Screenshot ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
