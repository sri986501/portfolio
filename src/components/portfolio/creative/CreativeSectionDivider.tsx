'use client';

import React from 'react';
import Image from 'next/image';

interface CreativeSectionDividerProps {
  className?: string;
  flip?: boolean;
}

export const CreativeSectionDivider: React.FC<CreativeSectionDividerProps> = ({
  className = '',
  flip = false,
}) => {
  return (
    <div 
      className={`relative w-full h-16 sm:h-24 overflow-hidden pointer-events-none select-none z-10 ${className}`}
      aria-hidden="true"
    >
      <div className={`relative w-full h-full ${flip ? 'scale-y-[-1]' : ''}`}>
        <Image
          src="/images/non-tech/section-ink-transition.jpg"
          alt=""
          role="presentation"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30 mix-blend-screen"
        />
        {/* Subtle top and bottom fades */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A070B] via-transparent to-[#0A070B]" />
      </div>
    </div>
  );
};
