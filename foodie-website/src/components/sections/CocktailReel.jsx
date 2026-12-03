'use client';
import React from 'react';
import { COCKTAIL_MARQUEE, COCKTAILS } from '@/data/cocktailsAndSpecials';
import { formatUSD } from '@/lib/format';
import SafeImage from '@/components/ui/SafeImage';

export default function CocktailReel() {
  return (
    <section className="overflow-hidden bg-[#FAF8F5] pb-24 pt-6 text-[#1A1A1A]">
      <div className="w-full overflow-hidden bg-[#C8102E] py-3 text-white">
        <div className="animate-marquee items-center gap-10 whitespace-nowrap">
          {[...COCKTAIL_MARQUEE, ...COCKTAIL_MARQUEE, ...COCKTAIL_MARQUEE].map((item, i) => (
            <div key={i} className="flex items-center gap-10 text-xs font-bold uppercase tracking-[0.24em]">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-16">
        <h2 className="font-display text-5xl font-bold uppercase tracking-tight text-[#C8102E] sm:text-7xl">
          SERIOUSLY DELICIOUS.
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {COCKTAILS.map((drink) => (
            <div
              key={drink.num}
              style={{ transform: `rotate(${drink.tilt})` }}
              className="group relative overflow-hidden rounded-3xl border border-[#1A1A1A]/10 bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:!rotate-0 hover:shadow-2xl"
            >
              <div className="relative h-72 overflow-hidden">
                <SafeImage src={drink.image} alt={drink.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#C8102E] font-display text-lg font-bold text-white shadow-lg ring-2 ring-white">
                  {drink.num}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold uppercase text-[#1A1A1A]">{drink.name}</h3>
                  <span className="font-display text-lg font-bold text-[#C8102E]">{formatUSD(drink.price)}</span>
                </div>
                <p className="mt-1.5 text-xs text-[#1A1A1A]/65">{drink.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
