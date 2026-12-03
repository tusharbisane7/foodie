'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { KINETIC_SPECIALS } from '@/data/cocktailsAndSpecials';
import { scrollToSection } from '@/lib/format';
import SafeImage from '@/components/ui/SafeImage';
import './KineticSpecials.css';

const MARQUEE_ITEMS = [
  { tag: 'LYCHEE SPRITZ', text: 'CHILLED COASTAL COCKTAILS · HALF-PRICE HAPPY HOUR 5–7 PM' },
  { tag: '900° WOK HEI', text: 'CHARRED PAK CHOI & HAND-PULLED NOODLES TOSSED TO ORDER' },
  { tag: 'LATE NIGHT DIM SUM', text: 'STEAMED BAMBOO BASKETS SERVED TILL MIDNIGHT BY THE SEA' },
  { tag: 'JASMINE NEGRONI', text: 'HOUSE-INFUSED BOTANICALS · SMOKE & CITRUS FINISH' },
];

export default function KineticSpecials() {
  const [specialIdx, setSpecialIdx] = useState(0);
  const [isSweeping, setIsSweeping] = useState(false);

  const triggerSlideTransition = useCallback((nextIdx) => {
    const total = KINETIC_SPECIALS.length;
    if (!total) return;
    const normalized = ((nextIdx % total) + total) % total;
    setIsSweeping(false);
    requestAnimationFrame(() => {
      setSpecialIdx(normalized);
      setIsSweeping(true);
    });
  }, []);

  useEffect(() => {
    if (!isSweeping) return;
    const clearTimer = setTimeout(() => setIsSweeping(false), 820);
    return () => clearTimeout(clearTimer);
  }, [isSweeping]);

  useEffect(() => {
    if (!KINETIC_SPECIALS.length) return;
    const timer = setInterval(() => {
      triggerSlideTransition(specialIdx + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [specialIdx, triggerSlideTransition]);

  const activeSpecial = KINETIC_SPECIALS[specialIdx] || KINETIC_SPECIALS[0];
  const headlineParts = activeSpecial.headline.trim().split(/\s+/);
  const scriptEyebrow = activeSpecial.eyebrow || "Today's";
  const goldHeadline = headlineParts[0] || activeSpecial.headline;
  const whiteSubheadline =
    headlineParts.length > 1 ? headlineParts.slice(1).join(' ') : 'FOOD MENU';

  return (
    <section id="specials" className="ks-section pt-8 pb-2 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14">
        {/* Wide Rounded Crimson Banner Card */}
        <div className="ks-banner-surface relative overflow-hidden rounded-3xl px-5 py-7 text-white sm:px-9 sm:py-10 md:px-14 md:py-12">
          {/* Multi-Bar Diagonal Slash-Wipe Layer */}
          <div
            className={`ks-slash-wipe-layer ${isSweeping ? 'is-sweeping' : ''}`}
            aria-hidden="true"
          >
            <div className="ks-slash-bar ks-slash-bar-1" />
            <div className="ks-slash-bar ks-slash-bar-2" />
            <div className="ks-slash-bar ks-slash-bar-3" />
          </div>

          {/* Decorative Concentric Background Arcs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10 sm:h-96 sm:w-96"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-12 h-72 w-72 rounded-full border border-[#FACC15]/15 sm:h-80 sm:w-80"
          />

          {/* Top Bar: Brand Pill + Slide Counter */}
          <div className="relative z-20 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3.5 py-1 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-white/95 sm:text-[11px]">
                FOODIE · CHINESE KITCHEN
              </span>
            </div>

            <span className="font-display text-xs font-bold tracking-[0.22em] text-white/75">
              0{specialIdx + 1} / 0{KINETIC_SPECIALS.length}
            </span>
          </div>

          {/* Main Grid: Vertical Dots + Staggered Typography + Rotating Dish */}
          <div className="relative z-20 mt-6 grid items-center gap-8 md:mt-7 md:grid-cols-12">
            <div className="flex items-center gap-3.5 sm:gap-6 md:col-span-7">
              {/* Vertical Slide Indicator Dots */}
              <div
                role="tablist"
                aria-label="Specials slides"
                className="flex shrink-0 flex-col items-center gap-2.5"
              >
                {KINETIC_SPECIALS.map((slide, i) => {
                  const isActive = i === specialIdx;
                  return (
                    <button
                      key={slide.id || i}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${slide.headline}`}
                      onClick={() => triggerSlideTransition(i)}
                      className={`rounded-full transition-all duration-300 ${
                        isActive
                          ? 'h-8 w-2.5 bg-[#FACC15] shadow-[0_0_12px_rgba(250,204,21,0.85)]'
                          : 'h-2.5 w-2.5 bg-white/35 hover:bg-white/75'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Staggered Text & CTA */}
              <div key={`copy-${specialIdx}`} className="min-w-0 flex-1">
                <p className="ks-reveal-1 ks-font-script-italic text-xl font-semibold text-white/95 sm:text-3xl">
                  {scriptEyebrow}
                </p>
                <h2 className="ks-reveal-2 mt-0.5 font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-[#FACC15] drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)] sm:text-6xl lg:text-7xl">
                  {goldHeadline}
                </h2>
                <h3 className="ks-reveal-3 font-display text-3xl font-bold uppercase leading-[0.94] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {whiteSubheadline}
                </h3>
                <p className="ks-reveal-3 mt-2.5 text-xs font-bold uppercase tracking-[0.22em] text-white/80 sm:text-sm">
                  {activeSpecial.sub}
                </p>

                <div className="ks-reveal-4 mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('set-table')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#1A1A1A] shadow-[0_10px_25px_rgba(0,0,0,0.25)] transition hover:scale-[1.03] hover:bg-white active:scale-95 sm:px-6"
                  >
                    <span>ORDER NOW</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/20 px-3.5 py-2.5 text-[11px] font-bold tracking-wide text-white/95 backdrop-blur-sm sm:text-xs">
                    <span className="h-2 w-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#22C55E]" />
                    <span>24/7 Free Delivery</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Rotating Dish Plate + Top-Right Circular Yellow Promo Badge */}
            <div className="flex items-center justify-center md:col-span-5 md:justify-end">
              <div key={`media-${specialIdx}`} className="ks-plate-entrance-wrap relative">
                <div className="relative h-48 w-48 rounded-full border-[6px] border-white bg-[#F6F4EF] p-2 shadow-[0_24px_50px_rgba(38,2,8,0.45)] ring-4 ring-[#FACC15]/45 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#221a17]">
                    <SafeImage
                      src={activeSpecial.image}
                      alt={activeSpecial.headline}
                      className="ks-dish-continuous-spin h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="ks-promo-badge-pop absolute -right-2 -top-2 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-[#FACC15] px-2 text-center font-display text-[#1A1A1A] shadow-[0_12px_26px_rgba(0,0,0,0.32)] ring-4 ring-[#C8102E] sm:-right-4 sm:-top-4 sm:h-24 sm:w-24">
                  <span className="text-[9px] font-bold uppercase leading-none tracking-[0.16em] sm:text-[10px]">
                    SPECIAL
                  </span>
                  <span className="mt-0.5 text-sm font-bold uppercase leading-none sm:text-xl">
                    {activeSpecial.badge}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-black/20">
            <div
              key={`prog-${specialIdx}`}
              className="ks-slide-progress-fill h-full w-full bg-[#FACC15]"
            />
          </div>
        </div>
      </div>

      {/* Full-Width Crimson Bottom Bar with Stacked Left Header & Marquee */}
      <div className="w-full overflow-x-clip border-t border-white/15 bg-[#C8102E] text-white shadow-[0_-10px_30px_rgba(143,9,30,0.22)]">
        <div className="flex w-full flex-col items-stretch md:flex-row md:items-center">
          <div className="shrink-0 border-b border-white/15 bg-[#9E0B22] px-5 py-4 sm:px-6 md:border-b-0 md:border-r md:px-10 md:py-5">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.26em] text-[#FACC15] sm:text-[11px]">
              AT THE BAR THIS WEEK
            </span>
            <span className="mt-0.5 block font-display text-xl font-bold uppercase leading-none tracking-wide text-white sm:text-3xl">
              EVERY NIGHT HAS A MOOD.
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden py-4 md:py-5">
            <div className="ks-bottom-marquee-track items-center gap-10 whitespace-nowrap">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <div key={idx} className="inline-flex items-center gap-4 px-2">
                  <span className="rounded-full bg-[#FACC15] px-3 py-0.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#1A1A1A]">
                    {item.tag}
                  </span>
                  <span className="font-display text-base font-bold uppercase tracking-wider text-white sm:text-xl">
                    {item.text}
                  </span>
                  <span className="ml-4 h-2 w-2 rounded-full bg-[#FACC15]/80" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}