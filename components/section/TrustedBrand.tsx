'use client';

import React from 'react';

const companyLogos: string[] = [
  'slack',
  'framer',
  'netflix',
  'google',
  'linkedin',
  'instagram',
  'facebook',
];

const TrustedBrand = () => {
  return (
    <>
      <style jsx>{`
        .marquee-inner {
          animation: marqueeScroll linear infinite;
        }
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <h3 className="text-base text-center text-slate-400  pb-14 font-medium">
        Trusted By Leading Brands
      </h3>

      <div className="overflow-hidden w-full relative max-w-5xl mx-auto select-none">
        {/* Left fade gradient */}
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />

        {/* Marquee container */}
        <div
          className="marquee-inner flex will-change-transform min-w-[200%]"
          style={{ animationDuration: '15s' }}
        >
          {/* Duplicated logos for seamless loop */}
          <div className="flex items-center">
            {[...companyLogos, ...companyLogos].map((company, index) => (
              <img
                key={index}
                src={`https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/companyLogo/${company}.svg`}
                alt={`${company} logo`}
                className="mx-6 h-10 w-auto object-contain draggable-false" // reasonable height, contain for proper scaling
                draggable={false}
              />
            ))}
          </div>
        </div>

        {/* Right fade gradient */}
        <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
      </div>
    </>
  );
};

export default TrustedBrand;