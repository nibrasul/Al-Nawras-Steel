'use client';

import React from 'react';

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
}

export default function Carousel({ children, className = '' }: CarouselProps) {
  return (
    <div className={`flex overflow-x-auto gap-6 snap-x snap-mandatory pb-6 scrollbar-thin ${className}`}>
      {React.Children.map(children, (child) => (
        <div className="snap-start shrink-0 min-w-[280px] sm:min-w-[360px] max-w-md">
          {child}
        </div>
      ))}
    </div>
  );
}
