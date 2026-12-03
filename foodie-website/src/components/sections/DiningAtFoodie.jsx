'use client';
import React, { useState } from 'react';
import { DINING_STRIPS } from '@/data/kitchenAndDining';
import SafeImage from '@/components/ui/SafeImage';

export default function DiningAtFoodie() {
  const [activeStripIdx, setActiveStripIdx] = useState(0);

  return (
    <section className="bg-white px-6 py-24 text-[#1A1A1A]">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#1A1A1A]/55">THE EXPERIENCE</p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#C8102E] sm:text-5xl">
            DINING AT FOODIE
          </h2>
        </div>

        <div className="mt-12 flex h-[430px] flex-col gap-3 md:flex-row">
          {DINING_STRIPS.map((strip, idx) => {
            const isOpen = idx === activeStripIdx;
            return (
              <div
                key={strip.title}
                onMouseEnter={() => setActiveStripIdx(idx)}
                onClick={() => setActiveStripIdx(idx)}
                style={{ flex: isOpen ? 4.5 : 1 }}
                className="relative cursor-pointer overflow-hidden rounded-3xl shadow-md transition-all duration-700 ease-out"
              >
                <SafeImage src={strip.image} alt={strip.title} className="h-full w-full object-cover transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {isOpen ? (
                  <div className="animate-fade-up absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="font-display text-3xl font-bold uppercase tracking-wide">{strip.title}</h3>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85">{strip.subtitle}</p>
                  </div>
                ) : (
                  <div className="absolute inset-0 hidden items-end justify-center pb-8 md:flex">
                    <span style={{ writingMode: 'vertical-rl' }} className="rotate-180 font-display text-sm font-bold uppercase tracking-[0.22em] text-white/95">
                      {strip.title}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
