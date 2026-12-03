
'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useId,
} from 'react';

import {
  ArrowRight,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';

import { scrollToSection } from '@/lib/format';

import './Navbar.css';

// =====================================================
// NAVIGATION LINKS
// =====================================================

const NAV_LINKS = [
  { id: 'hero', label: 'HOME' },
  { id: 'cocktails', label: 'COCKTAILS' },
  { id: 'menu-book', label: 'MENU' },
  { id: 'kitchen', label: 'KITCHEN' },
];

// =====================================================
// FIRE PARTICLES
// =====================================================

const FIRE_PARTICLES = Array.from(
  { length: 12 },
  (_, index) => ({
    id: index,
    x: 22 + ((index * 17) % 54),
    y: 76 + ((index * 7) % 18),
    radius: index % 3 === 0 ? 1.8 : 1.1,
    delay: `${index * 0.19}s`,
    duration: `${1.3 + (index % 4) * 0.3}s`,
    drift: `${index % 2 === 0 ? 12 : -12}px`,
    color: [
      '#FACC15',
      '#FB923C',
      '#FDE68A',
      '#FFFFFF',
    ][index % 4],
  })
);

// =====================================================
// LIVE ANIMATED COOKING WOK LOGO
// =====================================================

function FoodieWokLogo() {
  const id = useId();

  const metalId = `${id}-metal`;
  const fireId = `${id}-fire`;
  const blueFireId = `${id}-blue-fire`;
  const burnerId = `${id}-burner`;
  const glowId = `${id}-glow`;
  const steamId = `${id}-steam`;

  return (
    <span
      className="foodie-nav-wok"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 140"
        className="foodie-wok-svg"
      >
        <defs>

          {/* METALLIC WOK GRADIENT */}

          <linearGradient
            id={metalId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#E2E8F0" />
            <stop offset="60%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* ORANGE FLAME GRADIENT */}

          <linearGradient
            id={fireId}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="40%" stopColor="#F97316" />
            <stop offset="75%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#FEF3C7" />
          </linearGradient>

          {/* BLUE GAS BURNER FLAME */}

          <linearGradient
            id={blueFireId}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="40%" stopColor="#38BDF8" />
            <stop offset="80%" stopColor="#A5F3FC" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          {/* BURNER METAL */}

          <linearGradient
            id={burnerId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* FIRE GLOW */}

          <radialGradient id={glowId}>
            <stop
              offset="0%"
              stopColor="#FACC15"
              stopOpacity="0.8"
            />
            <stop
              offset="45%"
              stopColor="#F97316"
              stopOpacity="0.45"
            />
            <stop
              offset="100%"
              stopColor="#F97316"
              stopOpacity="0"
            />
          </radialGradient>

          {/* TRANSPARENT STEAM */}

          <linearGradient
            id={steamId}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#FFFFFF"
              stopOpacity="0.9"
            />
            <stop
              offset="100%"
              stopColor="#FFFFFF"
              stopOpacity="0.1"
            />
          </linearGradient>

        </defs>

        {/* ============================================
            BURNER AMBIENT GLOW
        ============================================ */}

        <ellipse
          cx="53"
          cy="103"
          rx="45"
          ry="30"
          fill={`url(#${glowId})`}
          className="foodie-burner-glow"
        />

        {/* ============================================
            BURNER SHADOW
        ============================================ */}

        <ellipse
          cx="53"
          cy="124"
          rx="37"
          ry="7"
          fill="#37000D"
          opacity="0.65"
        />

        {/* ============================================
            GAS BURNER BASE
        ============================================ */}

        <path
          d="
            M 23 111
            L 23 120
            Q 53 132 83 120
            L 83 111
            Z
          "
          fill={`url(#${burnerId})`}
          stroke="#475569"
          strokeWidth="1.5"
        />

        <ellipse
          cx="53"
          cy="111"
          rx="30"
          ry="8"
          fill="#1E293B"
          stroke="#94A3B8"
          strokeWidth="2"
        />

        <ellipse
          cx="53"
          cy="110"
          rx="21"
          ry="5"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.2"
          className="foodie-burner-ring"
        />

        {/* ============================================
            BLUE GAS FLAMES
        ============================================ */}

        <g className="foodie-blue-fire">

          {[28, 40, 52, 64, 76].map(
            (x, index) => (
              <path
                key={index}
                d="
                  M -6 0
                  Q -10 -9 0 -23
                  Q -1 -12 6 -7
                  Q 10 -2 4 2
                  Z
                "
                transform={`translate(${x} 111)`}
                fill={`url(#${blueFireId})`}
              />
            )
          )}

        </g>

        {/* ============================================
            LEFT ORANGE FLAME
        ============================================ */}

        <g className="foodie-fire-left">

          <path
            d="
              M 24 108
              C 12 97, 17 84, 25 76
              C 22 88, 35 90, 31 99
              C 40 91, 36 82, 39 77
              C 51 93, 42 108, 24 108
              Z
            "
            fill={`url(#${fireId})`}
          />

        </g>

        {/* ============================================
            CENTER ORANGE FLAME
        ============================================ */}

        <g className="foodie-fire-center">

          <path
            d="
              M 43 109
              C 28 96, 35 82, 47 69
              C 43 84, 57 88, 53 97
              C 64 87, 65 76, 61 69
              C 80 88, 73 107, 60 110
              Z
            "
            fill={`url(#${fireId})`}
          />

          <path
            d="
              M 47 108
              Q 37 97 50 87
              Q 48 97 57 102
              Q 64 95 62 88
              Q 73 104 59 110
              Z
            "
            fill="#FEF3C7"
          />

        </g>

        {/* ============================================
            RIGHT ORANGE FLAME
        ============================================ */}

        <g className="foodie-fire-right">

          <path
            d="
              M 69 109
              C 58 96, 65 87, 72 78
              C 70 90, 82 94, 80 101
              C 89 92, 85 85, 88 81
              C 98 98, 88 111, 69 109
              Z
            "
            fill={`url(#${fireId})`}
          />

        </g>

        {/* ============================================
            ANIMATED FLOATING FIRE PARTICLES
        ============================================ */}

        <g className="foodie-fire-particles">

          {FIRE_PARTICLES.map((particle) => (
            <circle
              key={particle.id}
              cx={particle.x}
              cy={particle.y}
              r={particle.radius}
              fill={particle.color}
              className="foodie-fire-particle"
              style={{
                '--spark-delay': particle.delay,
                '--spark-duration': particle.duration,
                '--spark-drift': particle.drift,
              }}
            />
          ))}

        </g>

        {/* ============================================
            ANIMATED COOKING WOK
        ============================================ */}

        <g className="foodie-cooking-wok">

          {/* WOK HANDLE */}

          <path
            d="M 84 75 L 112 60"
            stroke="#CBD5E1"
            strokeWidth="9"
            strokeLinecap="round"
          />

          <path
            d="M 88 73 L 112 60"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* HANDLE GRIP */}

          <path
            d="M 102 65 L 114 58"
            stroke="#334155"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* WOK BOWL */}

          <path
            d="
              M 9 66
              Q 51 79 94 66
              C 89 89, 73 99, 52 99
              C 31 99, 15 89, 9 66
              Z
            "
            fill={`url(#${metalId})`}
            stroke="#334155"
            strokeWidth="2"
          />

          {/* WOK OPENING */}

          <ellipse
            cx="51.5"
            cy="66"
            rx="42.5"
            ry="9"
            fill="#1E293B"
            stroke="#F8FAFC"
            strokeWidth="2.5"
          />

          {/* FOOD INSIDE WOK */}

          <path
            d="M 22 65 Q 29 53 39 65"
            stroke="#84CC16"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M 42 66 Q 49 53 58 64"
            stroke="#FACC15"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M 61 64 Q 68 54 79 65"
            stroke="#EF4444"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* METALLIC REFLECTION */}

          <path
            d="M 23 79 Q 34 91 49 92"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          <path
            d="M 58 93 Q 75 90 82 79"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />

        </g>

        {/* ============================================
            RISING STEAM EFFECTS
        ============================================ */}

        <g className="foodie-steam-container">

          <path
            d="
              M 29 60
              C 15 49, 18 39, 29 31
              C 40 22, 37 13, 28 5
            "
            stroke={`url(#${steamId})`}
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
            className="foodie-wok-steam foodie-steam-one"
          />

          <path
            d="
              M 51 58
              C 36 45, 40 35, 52 26
              C 65 16, 60 7, 52 0
            "
            stroke={`url(#${steamId})`}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            className="foodie-wok-steam foodie-steam-two"
          />

          <path
            d="
              M 73 60
              C 60 49, 62 40, 73 31
              C 84 22, 82 13, 73 5
            "
            stroke={`url(#${steamId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            className="foodie-wok-steam foodie-steam-three"
          />

        </g>

        {/* ============================================
            FLOATING GREEN HERBS
        ============================================ */}

        <g className="foodie-floating-herb">

          <ellipse
            cx="43"
            cy="48"
            rx="3"
            ry="6"
            fill="#84CC16"
            transform="rotate(-35 43 48)"
          />

          <ellipse
            cx="63"
            cy="43"
            rx="2.5"
            ry="5"
            fill="#A3E635"
            transform="rotate(35 63 43)"
          />

          <circle
            cx="54"
            cy="37"
            r="2"
            fill="#FACC15"
          />

        </g>

      </svg>
    </span>
  );
}

// =====================================================
// ANIMATED RED CHILLI LOGO
// =====================================================

function FoodieChilliLogo() {
  const id = useId();

  return (
    <span
      className="foodie-nav-chilli"
      aria-hidden="true"
    >
      <svg viewBox="0 0 65 90">

        <defs>
          <linearGradient
            id={id}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FF9A76" />
            <stop offset="35%" stopColor="#FF4136" />
            <stop offset="75%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
        </defs>

        {/* GREEN STEM */}

        <path
          d="M 35 23 C 40 12, 36 6, 29 3"
          stroke="#84CC16"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />

        {/* RED CHILLI BODY */}

        <path
          d="
            M 25 21
            C 38 15, 51 24, 51 38
            C 50 58, 31 77, 7 86
            C 19 72, 24 60, 20 45
            C 16 32, 18 25, 25 21
            Z
          "
          fill={`url(#${id})`}
          stroke="#7F1D1D"
          strokeWidth="2"
        />

        {/* GREEN TOP */}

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

        {/* CHILLI REFLECTION */}

        <path
          d="M 40 34 Q 45 49 30 64"
          stroke="#FDA4AF"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

      </svg>
    </span>
  );
}

// =====================================================
// MAIN NAVBAR COMPONENT
// =====================================================

export default function Navbar({ onReplaySplash }) {

  const [activeId, setActiveId] =
    useState('hero');

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const navbarRef = useRef(null);

  const mobileMenuId = useId();

  // ===================================================
  // SCROLL DETECTION
  // ===================================================

  useEffect(() => {

    const onScroll = () => {

      const scrollPosition =
        window.scrollY + 180;

      setScrolled(window.scrollY > 40);

      let currentSection = 'hero';

      for (
        let i = NAV_LINKS.length - 1;
        i >= 0;
        i--
      ) {

        const section =
          document.getElementById(
            NAV_LINKS[i].id
          );

        if (!section) continue;

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (sectionTop <= scrollPosition) {

          currentSection = NAV_LINKS[i].id;

          break;
        }
      }

      setActiveId(currentSection);
    };

    onScroll();

    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    );

    return () => {

      window.removeEventListener(
        'scroll',
        onScroll
      );
    };

  }, []);

  // ===================================================
  // CLOSE MOBILE MENU ON OUTSIDE CLICK
  // ===================================================

  useEffect(() => {

    if (!mobileOpen) return;

    const handleOutsideClick = (event) => {

      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    };

    const handleEscape = (event) => {

      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {

      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );

      document.removeEventListener(
        'keydown',
        handleEscape
      );
    };

  }, [mobileOpen]);

  // ===================================================
  // RESPONSIVE MENU DETECTION
  // ===================================================

  useEffect(() => {

    const desktopQuery =
      window.matchMedia('(min-width: 1100px)');

    const handleResize = (event) => {

      if (event.matches) {
        setMobileOpen(false);
      }
    };

    desktopQuery.addEventListener(
      'change',
      handleResize
    );

    return () => {

      desktopQuery.removeEventListener(
        'change',
        handleResize
      );
    };

  }, []);

  // ===================================================
  // NAVIGATION HANDLER
  // ===================================================

  const handleNavClick = (id) => {

    setActiveId(id);

    setMobileOpen(false);

    scrollToSection(id);
  };

  // ===================================================
  // REPLAY INTRO
  // ===================================================

  const handleReplay = () => {

    setMobileOpen(false);

    onReplaySplash?.();
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <header
      ref={navbarRef}
      className={`foodie-navbar-header ${
        scrolled
          ? 'foodie-navbar-scrolled'
          : ''
      }`}
    >

      <div className="foodie-navbar-container">

        {/* ============================================
            LIVE ANIMATED BRAND LOGO
        ============================================ */}

        <button
          type="button"
          className="foodie-navbar-brand"
          onClick={() => handleNavClick('hero')}
          aria-label="FOODIE Home"
        >

          <FoodieWokLogo />

          <span className="foodie-navbar-brand-content">

            <span className="foodie-navbar-brand-row">

              <span
                className="foodie-navbar-brand-name"
                aria-label="FOODIE"
              >

                {'FOODIE'.split('').map(
                  (letter, index) => (
                    <span
                      key={index}
                      className="foodie-brand-letter"
                      aria-hidden="true"
                      style={{
                        '--letter-delay':
                          `${index * 75}ms`,
                      }}
                    >
                      {letter}
                    </span>
                  )
                )}

              </span>

              <FoodieChilliLogo />

            </span>

            <span className="foodie-navbar-brand-subtitle">
              CHINESE KITCHEN BY THE SEA
            </span>

          </span>

        </button>

        {/* ============================================
            DESKTOP NAVIGATION
        ============================================ */}

        <nav
          className="foodie-navbar-desktop-nav"
          aria-label="Main navigation"
        >

          {NAV_LINKS.map((link) => (

            <button
              key={link.id}
              type="button"
              onClick={() =>
                handleNavClick(link.id)
              }
              aria-current={
                activeId === link.id
                  ? 'location'
                  : undefined
              }
              className={`foodie-navbar-link ${
                activeId === link.id
                  ? 'foodie-navbar-link-active'
                  : ''
              }`}
            >

              {link.label}

            </button>

          ))}

        </nav>

        {/* ============================================
            DESKTOP ACTIONS
        ============================================ */}

        <div className="foodie-navbar-actions">

          {onReplaySplash && (

            <button
              type="button"
              onClick={handleReplay}
              title="Replay Intro"
              aria-label="Replay Intro"
              className="foodie-navbar-replay"
            >
              <RotateCcw size={15} />
            </button>

          )}

          <button
            type="button"
            onClick={() =>
              handleNavClick('set-table')
            }
            className="foodie-navbar-book-3d"
          >
            BOOK IN 3D
          </button>

          <button
            type="button"
            onClick={() =>
              handleNavClick('reserve')
            }
            className="foodie-navbar-book-table"
          >

            <span>BOOK A TABLE</span>

            <span className="foodie-navbar-arrow">
              <ArrowRight size={15} />
            </span>

          </button>

        </div>

        {/* ============================================
            MOBILE MENU TOGGLE
        ============================================ */}

        <button
          type="button"
          onClick={() =>
            setMobileOpen((previous) => !previous)
          }
          aria-label={
            mobileOpen
              ? 'Close navigation'
              : 'Open navigation'
          }
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          className={`foodie-navbar-mobile-toggle ${
            mobileOpen
              ? 'foodie-navbar-mobile-toggle-active'
              : ''
          }`}
        >

          {mobileOpen
            ? <X size={22} />
            : <Menu size={22} />
          }

        </button>

      </div>

      {/* ==============================================
          MOBILE NAVIGATION DRAWER
      ============================================== */}

      {mobileOpen && (

        <div
          id={mobileMenuId}
          className="foodie-navbar-mobile-drawer"
        >

          <div className="foodie-navbar-mobile-heading">
            EXPLORE FOODIE
          </div>

          <nav
            className="foodie-navbar-mobile-links"
            aria-label="Mobile navigation"
          >

            {NAV_LINKS.map((link, index) => (

              <button
                key={link.id}
                type="button"
                onClick={() =>
                  handleNavClick(link.id)
                }
                aria-current={
                  activeId === link.id
                    ? 'location'
                    : undefined
                }
                className={`foodie-navbar-mobile-link ${
                  activeId === link.id
                    ? 'foodie-navbar-mobile-link-active'
                    : ''
                }`}
                style={{
                  '--nav-delay':
                    `${index * 65}ms`,
                }}
              >

                <span>{link.label}</span>

                <ArrowRight size={15} />

              </button>

            ))}

          </nav>

          <div className="foodie-navbar-mobile-actions">

            <button
              type="button"
              onClick={() =>
                handleNavClick('set-table')
              }
              className="foodie-navbar-book-3d"
            >
              BOOK IN 3D
            </button>

            <button
              type="button"
              onClick={() =>
                handleNavClick('reserve')
              }
              className="foodie-navbar-book-table"
            >

              <span>BOOK A TABLE</span>

              <span className="foodie-navbar-arrow">
                <ArrowRight size={15} />
              </span>

            </button>

            {onReplaySplash && (

              <button
                type="button"
                onClick={handleReplay}
                className="foodie-navbar-mobile-replay"
              >

                <RotateCcw size={15} />

                REPLAY INTRO

              </button>

            )}

          </div>

          <div className="foodie-navbar-mobile-footer">

            <span>FRESH</span>

            <i />

            <span>FIERY</span>

            <i />

            <span>FLAVOURFUL</span>

          </div>

        </div>

      )}

    </header>
  );
}
