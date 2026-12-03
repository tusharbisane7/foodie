
'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useId,
} from 'react';

import {
  Flame,
  ChevronLeft,
  ChevronRight,
  Compass,
  ZoomIn,
} from 'lucide-react';

import {
  HERO_DISHES,
  HERO_MARQUEE,
} from '@/data/heroDishes';

import { formatUSD } from '@/lib/format';
import SafeImage from '@/components/ui/SafeImage';

import './HeroLazySusan.css';

// =====================================================
// ANIMATION CONFIGURATION
// =====================================================

const INTRO_CONFIG = {
  zoomIn: 800,
  zoomOut: 2800,
  rotate: 3800,
  finish: 8000,
};

const NORMAL_TRANSITION =
  '0.78s cubic-bezier(0.22, 1, 0.36, 1)';

const AUTO_TRANSITION =
  '4s cubic-bezier(0.45, 0, 0.55, 1)';

// =====================================================
// CONTINUOUS NEON GREEN ENERGY EFFECT
// =====================================================

function NeonEnergy({ focused }) {
  return (
    <div
      className={`hero-energy ${
        focused ? 'hero-energy--focus' : ''
      }`}
      aria-hidden="true"
    >

      {/* SOFT GREEN BACKGROUND LIGHT */}

      <div className="hero-neon-glow" />

      {/* MAIN GREEN RING */}

      <div className="hero-neon-ring" />

      {/* INNER GLOWING RIM */}

      <div className="hero-neon-inner-rim" />

      {/* CONTINUOUS ROTATING ENERGY */}

      <div className="hero-energy-rotator">

        <div className="hero-neon-orbit" />

        <div className="hero-neon-orbit-secondary" />

        <div className="hero-neon-electric-wave" />

        <div className="hero-neon-electric-wave-secondary" />

        {/* 36 ROTATING GREEN PARTICLES */}

        {Array.from({ length: 36 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 36;

          const radius = 59 + (i % 5) * 2.5;

          return (
            <span
              key={i}
              className="hero-neon-spark"
              style={{
                left: `${
                  50 + Math.cos(angle) * radius
                }%`,

                top: `${
                  50 + Math.sin(angle) * radius
                }%`,

                width: `${2 + (i % 4)}px`,

                height: `${2 + (i % 3)}px`,

                animationDelay: `${
                  -(i % 12) * 0.2
                }s`,

                animationDuration: `${
                  1.5 + (i % 5) * 0.3
                }s`,
              }}
            />
          );
        })}

      </div>

    </div>
  );
}

// =====================================================
// FOOD STEAM COMPONENT
// =====================================================

function FoodSteam() {
  return (
    <div className="hero-steam-container pointer-events-none absolute -top-9 inset-x-0 z-40 flex justify-center gap-2">

      <svg
        width="14"
        height="36"
        viewBox="0 0 16 40"
        className="hero-steam-1"
      >
        <path
          d="M8 38 Q2 26 9 16 T7 2"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <svg
        width="14"
        height="36"
        viewBox="0 0 16 40"
        className="hero-steam-2"
      >
        <path
          d="M8 38 Q14 24 7 14 T9 2"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <svg
        width="14"
        height="36"
        viewBox="0 0 16 40"
        className="hero-steam-3"
      >
        <path
          d="M8 38 Q3 25 10 15 T6 2"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

    </div>
  );
}

// =====================================================
// MAIN HERO COMPONENT
// =====================================================

export default function HeroLazySusan() {

  // ===================================================
  // STATES
  // ===================================================

  const [activeDishIdx, setActiveDishIdx] =
    useState(0);

  const [wheelRotation, setWheelRotation] =
    useState(0);

  const [focusView, setFocusView] =
    useState(false);

  const [introRunning, setIntroRunning] =
    useState(true);

  const [isAutoRotating, setIsAutoRotating] =
    useState(false);

  const introTimers = useRef([]);

  const rimTextId = useId();

  const totalDishes = HERO_DISHES.length;

  const activeDish = HERO_DISHES[activeDishIdx];

  // ===================================================
  // AUTOMATIC CINEMATIC OPENING ANIMATION
  // ===================================================

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion || totalDishes === 0) {
      setIntroRunning(false);
      return;
    }

    // STEP 1: AUTOMATIC ZOOM IN

    const zoomInTimer = window.setTimeout(() => {
      setFocusView(true);
    }, INTRO_CONFIG.zoomIn);

    // STEP 2: AUTOMATIC ZOOM OUT

    const zoomOutTimer = window.setTimeout(() => {
      setFocusView(false);
    }, INTRO_CONFIG.zoomOut);

    // STEP 3: ROTATE TABLE 360 DEGREES

    const rotateTimer = window.setTimeout(() => {
      setIsAutoRotating(true);

      setWheelRotation((prev) => prev - 360);
    }, INTRO_CONFIG.rotate);

    // STEP 4: FINISH INTRO

    const finishTimer = window.setTimeout(() => {
      setIsAutoRotating(false);

      setIntroRunning(false);

      introTimers.current = [];
    }, INTRO_CONFIG.finish);

    introTimers.current = [
      zoomInTimer,
      zoomOutTimer,
      rotateTimer,
      finishTimer,
    ];

    // CLEANUP ON COMPONENT UNMOUNT

    return () => {
      introTimers.current.forEach((timer) => {
        window.clearTimeout(timer);
      });

      introTimers.current = [];
    };
  }, [totalDishes]);

  // ===================================================
  // CANCEL PENDING INTRO ANIMATIONS
  // ===================================================

  const cancelIntro = () => {
    introTimers.current.forEach((timer) => {
      window.clearTimeout(timer);
    });

    introTimers.current = [];

    setIntroRunning(false);
  };

  // ===================================================
  // MANUAL ROTATION
  // ===================================================

  const rotateWheelTo = (targetIdx) => {
    if (totalDishes === 0 || isAutoRotating) {
      return;
    }

    cancelIntro();

    const step = 360 / totalDishes;

    let diff = targetIdx - activeDishIdx;

    if (diff > totalDishes / 2) {
      diff -= totalDishes;
    }

    if (diff < -totalDishes / 2) {
      diff += totalDishes;
    }

    setWheelRotation((prev) => prev - diff * step);

    setActiveDishIdx(targetIdx);
  };

  // ===================================================
  // NEXT DISH
  // ===================================================

  const nextDish = () => {
    if (!totalDishes || isAutoRotating) return;

    rotateWheelTo(
      (activeDishIdx + 1) % totalDishes
    );
  };

  // ===================================================
  // PREVIOUS DISH
  // ===================================================

  const prevDish = () => {
    if (!totalDishes || isAutoRotating) return;

    rotateWheelTo(
      (activeDishIdx - 1 + totalDishes) %
        totalDishes
    );
  };

  // ===================================================
  // FOOD CLICK HANDLER
  // ===================================================

  const handleDishClick = (idx) => {
    if (isAutoRotating) return;

    cancelIntro();

    if (idx === activeDishIdx) {
      setFocusView((prev) => !prev);
    } else {
      rotateWheelTo(idx);

      setFocusView(true);
    }
  };

  // ===================================================
  // MANUAL ZOOM MODE
  // ===================================================

  const handleFocusChange = (value) => {
    if (isAutoRotating) return;

    cancelIntro();

    setFocusView(value);
  };

  // ===================================================
  // MANUAL FULL TABLE SPIN
  // ===================================================

  const handleSpinTable = () => {
    if (!totalDishes || isAutoRotating) return;

    cancelIntro();

    setFocusView(false);

    setWheelRotation((prev) => prev - 360);
  };

  // ===================================================
  // ANIMATION TRANSITION
  // ===================================================

  const rotationTransition = isAutoRotating
    ? AUTO_TRANSITION
    : NORMAL_TRANSITION;

  // ===================================================
  // EMPTY DISH SAFETY
  // ===================================================

  if (!activeDish) {
    return null;
  }

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      id="hero"
      className={`hero-stage-bg relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 text-white ${
        introRunning ? 'hero-intro-running' : ''
      }`}
    >

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-6 py-10 lg:grid-cols-12">

        {/* ============================================
            LEFT SIDE - FOOD INFORMATION
        ============================================ */}

        <div className="relative z-10 lg:col-span-5">

          <p className="text-xs font-bold uppercase tracking-[0.26em] text-white/80">

            FOODIE · COASTAL KITCHEN BY THE SEA

          </p>

          <div
            key={activeDish.id}
            className="animate-fade-up mt-3"
          >

            {/* FOOD NAME */}

            <h1 className="font-display text-5xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-7xl">

              {activeDish.name}

            </h1>

            {/* FOOD DESCRIPTION */}

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">

              {activeDish.description}

            </p>

            {/* FOOD PRICE */}

            <div className="mt-6 flex flex-wrap items-center gap-3">

              <span className="inline-flex items-center rounded-full bg-white px-5 py-2 font-display text-2xl font-bold text-[#C8102E] shadow-lg">

                {formatUSD(activeDish.price)}

              </span>

            </div>

          </div>

          {/* ==========================================
              VIEW MODE BUTTONS
          ========================================== */}

          <div className="mt-7 flex flex-wrap items-center gap-2.5">

            {/* SPIN THE TABLE */}

            <button
              type="button"
              disabled={isAutoRotating}
              onClick={handleSpinTable}
              className={`hero-control-button inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition ${
                !focusView
                  ? 'bg-[#FACC15] text-[#1A1A1A] shadow-md'
                  : 'border border-white/35 bg-white/10 text-white hover:bg-white/20'
              }`}
            >

              <Compass className="h-3.5 w-3.5" />

              SPIN THE TABLE

            </button>

            {/* ZOOM DISH */}

            <button
              type="button"
              disabled={isAutoRotating}
              onClick={() =>
                handleFocusChange(!focusView)
              }
              aria-pressed={focusView}
              className={`hero-control-button inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition ${
                focusView
                  ? 'hero-focus-btn-active'
                  : 'border border-white/35 bg-white/10 text-white hover:bg-white/20'
              }`}
            >

              <ZoomIn className="h-3.5 w-3.5" />

              {focusView ? 'ZOOM OUT' : 'ZOOM DISH'}

            </button>

          </div>

          {/* ==========================================
              PREVIOUS AND NEXT BUTTONS
          ========================================== */}

          <div className="mt-6 flex items-center gap-3">

            <button
              type="button"
              disabled={isAutoRotating}
              onClick={prevDish}
              aria-label="Previous dish"
              className="hero-control-button flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/40 bg-[#A30D24]/60 text-white transition hover:border-white hover:bg-white hover:text-[#C8102E]"
            >

              <ChevronLeft className="h-5 w-5" />

            </button>

            <button
              type="button"
              disabled={isAutoRotating}
              onClick={nextDish}
              aria-label="Next dish"
              className="hero-control-button flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/40 bg-[#A30D24]/60 text-white transition hover:border-white hover:bg-white hover:text-[#C8102E]"
            >

              <ChevronRight className="h-5 w-5" />

            </button>

            {/* DISH COUNTER */}

            <span className="ml-2 font-display text-sm font-semibold tracking-[0.2em] text-white/80">

              {String(activeDishIdx + 1).padStart(2, '0')}

              {' / '}

              {String(totalDishes).padStart(2, '0')}

            </span>

          </div>

        </div>

        {/* ============================================
            RIGHT SIDE - ROTATING FOOD TABLE
        ============================================ */}

        <div className="hero-visual relative flex items-center justify-center py-6 lg:col-span-7 lg:justify-end">

          <div className="hero-wheel-container relative">

            {/* MAIN ROTATING PORCELAIN TABLE */}

            <div
              className={`hero-turntable-plate relative h-full w-full rounded-full border-[10px] border-white ${
                isAutoRotating
                  ? 'hero-auto-rotating'
                  : ''
              }`}
              style={{
                transform: `rotate(${wheelRotation}deg)`,

                transition: `transform ${rotationTransition}`,
              }}
            >

              {/* ======================================
                  CIRCULAR TABLE TEXT
              ====================================== */}

              <svg
                viewBox="0 0 500 500"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
              >

                <defs>

                  <path
                    id={rimTextId}
                    d="M 250, 250 m -178, 0 a 178,178 0 1,1 356,0 a 178,178 0 1,1 -356,0"
                  />

                </defs>

                <text
                  fill="#5c3b2e"
                  fontSize="13"
                  fontWeight="700"
                  letterSpacing="7"
                >

                  <textPath href={`#${rimTextId}`}>

                    FOODIE · COASTAL KITCHEN BY THE SEA ·
                    FIRE &amp; STEAM · FOODIE ·

                  </textPath>

                </text>

              </svg>

              {/* ======================================
                  CENTER BRAND LOGO
              ====================================== */}

              <div
                className={`hero-center-logo absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e2ddd3] bg-white shadow-inner ${
                  focusView
                    ? 'hero-center-logo-hidden'
                    : ''
                }`}
              >

                <div
                  style={{
                    transform: `rotate(${-wheelRotation}deg)`,

                    transition: `transform ${rotationTransition}`,
                  }}
                  className="text-center"
                >

                  <Flame className="mx-auto h-4 w-4 text-[#C8102E]" />

                  <span className="mt-0.5 block font-display text-[10px] font-bold tracking-[0.22em] text-[#5c3b2e]">

                    FOODIE

                  </span>

                </div>

              </div>

              {/* ======================================
                  FOOD DISHES
              ====================================== */}

              {HERO_DISHES.map((dish, idx) => {

                const angleDeg =
                  idx * (360 / totalDishes) + 180;

                const angleRad =
                  (angleDeg * Math.PI) / 180;

                const radiusPct = 34;

                const isActive =
                  idx === activeDishIdx;

                const leftPct =
                  focusView && isActive
                    ? 50
                    : 50 + radiusPct * Math.cos(angleRad);

                const topPct =
                  focusView && isActive
                    ? 50
                    : 50 + radiusPct * Math.sin(angleRad);

                // FOOD ZOOM SCALE

                const dishScale = focusView
                  ? isActive
                    ? 1.85
                    : 0.4
                  : isActive
                    ? 1.24
                    : 0.84;

                return (
                  <div
                    key={dish.id}
                    className={`hero-dish-slot absolute h-24 w-24 sm:h-32 sm:w-32 ${
                      isActive ? 'z-30' : 'z-10'
                    }`}
                    style={{
                      left: `${leftPct}%`,

                      top: `${topPct}%`,

                      transform: `
                        translate(-50%, -50%)
                        rotate(${-wheelRotation}deg)
                        scale(${dishScale})
                      `,

                      opacity:
                        focusView && !isActive
                          ? 0.14
                          : 1,

                      transition: `
                        left ${NORMAL_TRANSITION},
                        top ${NORMAL_TRANSITION},
                        transform ${rotationTransition},
                        opacity 0.5s ease
                      `,
                    }}
                  >

                    {/* ================================
                        CONTINUOUS GREEN ENERGY
                    ================================ */}

                    {isActive && (
                      <NeonEnergy focused={focusView} />
                    )}

                    {/* ================================
                        ANIMATED STEAM
                    ================================ */}

                    {isActive && <FoodSteam />}

                    {/* ================================
                        FOOD IMAGE BUTTON
                    ================================ */}

                    <button
                      type="button"
                      disabled={isAutoRotating}
                      onClick={() => handleDishClick(idx)}
                      aria-label={dish.name}
                      aria-pressed={isActive && focusView}
                      className={`hero-food-button group relative z-10 h-full w-full rounded-full bg-white p-1.5 ${
                        isActive
                          ? 'hero-food-button-active'
                          : ''
                      }`}
                    >

                      <div className="h-full w-full overflow-hidden rounded-full bg-[#221a17]">

                        <SafeImage
                          src={dish.image}
                          alt={dish.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                      </div>

                    </button>

                  </div>
                );

              })}

            </div>

          </div>

        </div>

      </div>

      {/* ==============================================
          BOTTOM MARQUEE
      ============================================== */}

      <div className="w-full overflow-hidden border-t border-white/15 bg-[#A30D24] py-3.5">

        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">

          {[...HERO_MARQUEE, ...HERO_MARQUEE].map(
            (text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-10 text-xs font-bold uppercase tracking-[0.24em] text-white"
              >

                <span>{text}</span>

                <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />

              </div>
            )
          )}

        </div>

      </div>

    </section>
  );
}
