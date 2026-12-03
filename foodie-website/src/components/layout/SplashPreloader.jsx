
'use client';

import React, {
  useEffect,
  useRef,
  useId,
} from 'react';

import './SplashPreloader.css';

// =====================================================
// SPLASH CONFIGURATION
// =====================================================

const BRAND_NAME = 'FOODIE';

const SUBTITLE_TEXT = 'CHINESE KITCHEN BY THE SEA';

const SPLASH_DURATION = 3400;

const SPARK_COLORS = [
  '#F97316',
  '#EA580C',
  '#FACC15',
  '#FDE047',
  '#84CC16',
];

// =====================================================
// FIRE PARTICLES
// =====================================================

const SPARKS = Array.from(
  { length: 28 },
  (_, i) => ({
    id: i,

    size: 2 + (i % 4),

    left: 15 + ((i * 19) % 70),

    top: 65 + ((i * 13) % 30),

    rise: -(65 + (i % 6) * 20),

    drift:
      (i % 2 === 0 ? 1 : -1) *
      (8 + (i % 5) * 7),

    duration: 1.4 + (i % 5) * 0.3,

    delay: (i % 9) * 0.18,

    color:
      SPARK_COLORS[i % SPARK_COLORS.length],
  })
);

// =====================================================
// ANIMATED FIRE PARTICLES
// =====================================================

function FireParticles() {
  return (
    <div
      className="foodie-fire-particles"
      aria-hidden="true"
    >
      {SPARKS.map((spark) => (
        <span
          key={spark.id}
          className="foodie-spark-particle"
          style={{
            width: `${spark.size}px`,
            height: `${spark.size}px`,
            left: `${spark.left}%`,
            top: `${spark.top}%`,
            backgroundColor: spark.color,
            boxShadow: `0 0 9px ${spark.color}`,

            '--rise': `${spark.rise}px`,
            '--drift': `${spark.drift}px`,
            '--duration': `${spark.duration}s`,
            '--delay': `${spark.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// =====================================================
// PREMIUM WOK AND HOT FLAME
// =====================================================

function WokEmblem() {
  const gradientId = useId();

  const innerGradientId = useId();

  const wokGradientId = useId();

  return (
    <div
      className="foodie-wok-emblem"
      aria-hidden="true"
    >

      <div className="foodie-wok-ambient-glow" />

      <FireParticles />

      <svg
        viewBox="0 0 240 180"
        className="foodie-wok-svg"
      >

        <defs>

          <linearGradient
            id={gradientId}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="40%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FACC15" />
          </linearGradient>

          <linearGradient
            id={innerGradientId}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FEF3C7" />
          </linearGradient>

          <linearGradient
            id={wokGradientId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#E7D9C7" />
            <stop offset="100%" stopColor="#A89989" />
          </linearGradient>

        </defs>

        {/* MAIN HOT FLAME */}

        <g className="foodie-main-flame">

          <path
            d="
              M 103 115
              C 75 100, 76 74, 91 53
              C 102 38, 107 25, 103 10
              C 128 29, 137 50, 127 72
              C 144 61, 150 43, 145 29
              C 171 51, 179 87, 155 109
              C 141 124, 119 126, 103 115
              Z
            "
            fill={`url(#${gradientId})`}
          />

          {/* INNER YELLOW FLAME */}

          <path
            d="
              M 113 116
              C 97 105, 99 85, 112 67
              C 123 80, 127 91, 122 101
              C 135 92, 139 80, 137 70
              C 155 86, 151 107, 136 117
              Z
            "
            fill={`url(#${innerGradientId})`}
            className="foodie-inner-flame"
          />

        </g>

        {/* WOK HANDLE */}

        <path
          d="M 173 131 L 222 105"
          stroke="#E7D9C7"
          strokeWidth="13"
          strokeLinecap="round"
          className="foodie-wok-handle"
        />

        <path
          d="M 177 128 L 221 105"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* WOK BOWL */}

        <g className="foodie-wok-bowl">

          <path
            d="
              M 42 118
              Q 111 138 182 118
              C 172 151, 148 170, 112 170
              C 76 170, 51 151, 42 118
              Z
            "
            fill={`url(#${wokGradientId})`}
            stroke="#100507"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* WOK TOP RIM */}

          <path
            d="M 42 118 Q 111 138 182 118"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* WOK REFLECTION */}

          <path
            d="M 63 139 Q 83 160 111 160"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
          />

        </g>

      </svg>

    </div>
  );
}

// =====================================================
// RED CHILLI SYMBOL
// =====================================================

function ChilliSymbol() {
  const chilliGradient = useId();

  return (
    <span
      className="foodie-chilli-symbol"
      aria-hidden="true"
    >

      <svg viewBox="0 0 65 90">

        <defs>

          <linearGradient
            id={chilliGradient}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FF5548" />
            <stop offset="50%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>

        </defs>

        {/* GREEN CHILLI STEM */}

        <path
          d="M 35 23 C 40 12, 36 6, 29 3"
          stroke="#84CC16"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* CHILLI BODY */}

        <path
          d="
            M 25 21
            C 38 15, 51 24, 51 38
            C 50 58, 31 77, 7 86
            C 19 72, 24 60, 20 45
            C 16 32, 18 25, 25 21
            Z
          "
          fill={`url(#${chilliGradient})`}
          stroke="#7F1D1D"
          strokeWidth="1.5"
        />

        {/* GREEN CHILLI TOP */}

        <path
          d="
            M 24 22
            Q 35 14 43 24
            L 37 31
            L 31 26
            L 25 31
            Z
          "
          fill="#65A30D"
        />

        {/* CHILLI LIGHT REFLECTION */}

        <path
          d="M 40 34 Q 45 49 30 64"
          stroke="#FDA4AF"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />

      </svg>

    </span>
  );
}

// =====================================================
// MAIN SPLASH PRELOADER
// =====================================================

export default function SplashPreloader({
  state = 'visible',
  onDismiss,
}) {

  const dismissRef = useRef(onDismiss);

  const dismissedRef = useRef(false);

  // Keep the latest callback without restarting timer.

  useEffect(() => {
    dismissRef.current = onDismiss;
  }, [onDismiss]);

  // ===================================================
  // AUTOMATIC WEBSITE OPENING
  // ===================================================

  useEffect(() => {
    if (state !== 'visible') return;

    dismissedRef.current = false;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const timer = window.setTimeout(() => {
      if (dismissedRef.current) return;

      dismissedRef.current = true;

      dismissRef.current?.();
    }, reducedMotion ? 300 : SPLASH_DURATION);

    return () => {
      window.clearTimeout(timer);
    };
  }, [state]);

  // ===================================================
  // PREVENT BACKGROUND SCROLLING
  // ===================================================

  useEffect(() => {
    if (state === 'hidden') return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [state]);

  // ===================================================
  // HIDE SPLASH
  // ===================================================

  if (state === 'hidden') {
    return null;
  }

  const isExiting = state === 'wiping';

  return (
    <section
      aria-label="FOODIE loading screen"
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      className={`foodie-splash-stage ${
        isExiting
          ? 'foodie-exiting-circle'
          : ''
      }`}
    >

      {/* BACKGROUND DECORATION */}

      <div
        className="foodie-splash-texture"
        aria-hidden="true"
      />

      <div
        className="foodie-splash-halo"
        aria-hidden="true"
      />

      <div
        className="foodie-splash-ring foodie-splash-ring-one"
        aria-hidden="true"
      />

      <div
        className="foodie-splash-ring foodie-splash-ring-two"
        aria-hidden="true"
      />

      {/* MAIN BRAND CONTENT */}

      <div className="foodie-splash-content">

        {/* WOK AND FLAME */}

        <WokEmblem />

        {/* ANIMATED FOODIE BRAND */}

        <div className="foodie-brand-wrapper">

          <h1
            className="foodie-brand-name"
            aria-label={BRAND_NAME}
          >

            {BRAND_NAME.split('').map(
              (letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="foodie-brand-letter"
                  aria-hidden="true"
                  style={{
                    '--letter-delay':
                      `${350 + index * 115}ms`,
                  }}
                >
                  {letter}
                </span>
              )
            )}

          </h1>

          {/* PROPERLY POSITIONED CHILLI */}

          <ChilliSymbol />

        </div>

        {/* GOLDEN DECORATIVE DIVIDER */}

        <div
          className="foodie-brand-divider"
          aria-hidden="true"
        >
          <span />

          <i />

          <span />
        </div>

        {/* ANIMATED SUBTITLE */}

        <p
          className="foodie-splash-subtitle"
          aria-label={SUBTITLE_TEXT}
        >

          {SUBTITLE_TEXT.split('').map(
            (character, index) => (
              <span
                key={index}
                aria-hidden="true"
                className="foodie-type-char"
                style={{
                  '--type-delay':
                    `${1100 + index * 45}ms`,
                }}
              >
                {character === ' '
                  ? '\u00A0'
                  : character}
              </span>
            )
          )}

        </p>

        {/* LOADING PROGRESS */}

        <div className="foodie-loading-section">

          <div
            className="foodie-loading-track"
            aria-hidden="true"
          >

            <div className="foodie-loading-progress" />

          </div>

          <p className="foodie-loading-text">

            PREPARING YOUR EXPERIENCE

          </p>

        </div>

      </div>

      {/* BOTTOM BRAND TAGLINE */}

      <div className="foodie-splash-footer">

        <span>FRESH</span>

        <i />

        <span>FIERY</span>

        <i />

        <span>FLAVOURFUL</span>

      </div>

    </section>
  );
}
