
'use client';

import React, { useId } from 'react';

import {
  Flame,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
  ArrowRight,
  ChevronRight,
  Utensils,
  CalendarDays,
  Heart,
  ChefHat,
  Waves,
} from 'lucide-react';

import { scrollToSection } from '@/lib/format';

import './Footer.css';

// =====================================================
// RESTAURANT CONFIGURATION
// =====================================================

const RESTAURANT = {
  name: 'FOODIE',
  address: '420 Ganesh Tekdi,Behind Nagpur Railway Station, Nagpur, Maharashtra, India',
  phone: '+91 9067934163',
  phoneLink: '+919067934163',
  email: 'hello@foodiecoastal.com',
  hours: 'Daily: 10:00 AM – 11:30 PM',
};

const FOOTER_LINKS = [
  {
    id: 'hero',
    label: 'Home',
  },
  {
    id: 'menu-book',
    label: 'Explore Our Menu',
  },
  {
    id: 'kitchen',
    label: 'From The Kitchen',
  },
  {
    id: 'cocktails',
    label: 'Signature Cocktails',
  },
  {
    id: 'set-table',
    label: 'Set Your Own Table',
  },
  {
    id: 'reserve',
    label: 'Reserve A Table',
  },
];

const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 7) % 100}%`,
  size: `${2 + (i % 3)}px`,
  duration: `${5 + (i % 6)}s`,
  delay: `${-i * 0.7}s`,
  drift: `${i % 2 === 0 ? 40 : -40}px`,
}));

// =====================================================
// ANIMATED BACKGROUND PARTICLES
// =====================================================

function FooterParticles() {
  return (
    <div
      className="foodie-footer-particles"
      aria-hidden="true"
    >
      {EMBERS.map((ember) => (
        <span
          key={ember.id}
          className="foodie-footer-particle"
          style={{
            '--particle-left': ember.left,
            '--particle-size': ember.size,
            '--particle-duration': ember.duration,
            '--particle-delay': ember.delay,
            '--particle-drift': ember.drift,
          }}
        />
      ))}
    </div>
  );
}

// =====================================================
// ANIMATED COOKING WOK LOGO
// Independent from Navbar
// =====================================================

function FooterWokLogo() {
  const uid = useId().replace(/:/g, '');

  return (
    <span
      className="foodie-footer-wok"
      aria-hidden="true"
    >
      <span className="foodie-footer-wok-halo" />

      <svg
        viewBox="0 0 150 155"
        className="foodie-footer-wok-svg"
      >
        <defs>
          <linearGradient
            id={`${uid}-metal`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#858585" />
            <stop offset="30%" stopColor="#343434" />
            <stop offset="70%" stopColor="#151515" />
            <stop offset="100%" stopColor="#626262" />
          </linearGradient>

          <linearGradient
            id={`${uid}-fire`}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#c8102e" />
            <stop offset="40%" stopColor="#ff6500" />
            <stop offset="75%" stopColor="#ffbd18" />
            <stop offset="100%" stopColor="#fff6a3" />
          </linearGradient>

          <linearGradient
            id={`${uid}-gas`}
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#2349ff" />
            <stop offset="60%" stopColor="#00c8ff" />
            <stop offset="100%" stopColor="#dffaff" />
          </linearGradient>

          <radialGradient id={`${uid}-glow`}>
            <stop
              offset="0%"
              stopColor="#ff9900"
              stopOpacity="0.55"
            />
            <stop
              offset="100%"
              stopColor="#ff5500"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {/* Fire glow */}

        <ellipse
          cx="69"
          cy="112"
          rx="57"
          ry="36"
          fill={`url(#${uid}-glow)`}
          className="foodie-footer-svg-glow"
        />

        {/* Burner base */}

        <ellipse
          cx="70"
          cy="138"
          rx="42"
          ry="9"
          fill="#292929"
          stroke="#666666"
          strokeWidth="1.5"
        />

        <ellipse
          cx="70"
          cy="132"
          rx="34"
          ry="6"
          fill="#171717"
          stroke="#555555"
          strokeWidth="2"
        />

        {/* Blue gas flames */}

        <g
          fill={`url(#${uid}-gas)`}
          className="foodie-footer-gas"
        >
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={`
                M ${42 + i * 9} 132
                Q ${38 + i * 9} 121
                  ${46 + i * 9} 112
                Q ${52 + i * 9} 124
                  ${50 + i * 9} 132 Z
              `}
            />
          ))}
        </g>

        {/* Animated orange fire */}

        <g fill={`url(#${uid}-fire)`}>
          <path
            className="foodie-footer-fire-left"
            d="
              M 35 126
              C 20 108 42 99 34 78
              C 55 89 51 104 61 115
              C 62 130 44 137 35 126
            "
          />

          <path
            className="foodie-footer-fire-center"
            d="
              M 56 130
              C 40 107 76 96 67 67
              C 97 88 78 105 94 117
              C 105 137 70 143 56 130
            "
          />

          <path
            className="foodie-footer-fire-right"
            d="
              M 91 128
              C 80 110 105 98 100 83
              C 124 102 116 128 103 132
              Z
            "
          />
        </g>

        {/* Wok body */}

        <g className="foodie-footer-wok-body">

          {/* Handle */}

          <path
            d="
              M 103 83
              L 139 65
              Q 147 63 147 70
              L 112 92
              Z
            "
            fill="#353535"
            stroke="#777777"
            strokeWidth="1.5"
          />

          {/* Main cooking bowl */}

          <path
            d="
              M 19 79
              Q 30 117 69 120
              Q 109 117 120 79
              Z
            "
            fill={`url(#${uid}-metal)`}
            stroke="#666666"
            strokeWidth="1.5"
          />

          <ellipse
            cx="69"
            cy="79"
            rx="50"
            ry="13"
            fill="#191919"
            stroke="#a3a3a3"
            strokeWidth="2.5"
          />

          {/* Noodles */}

          <path
            d="M 38 81 Q 62 65 97 81"
            stroke="#e9b759"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M 43 85 Q 70 70 99 85"
            stroke="#f0cc83"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          {/* Vegetables */}

          <ellipse
            cx="53"
            cy="77"
            rx="8"
            ry="3"
            fill="#70ad36"
          />

          <ellipse
            cx="82"
            cy="79"
            rx="9"
            ry="3"
            fill="#e74930"
          />

          <ellipse
            cx="69"
            cy="73"
            rx="7"
            ry="3"
            fill="#facc15"
          />

          {/* Metal reflection */}

          <path
            d="M 30 91 Q 42 108 66 112"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Flying vegetables */}

        <g className="foodie-footer-veg foodie-footer-veg-one">
          <ellipse
            cx="47"
            cy="58"
            rx="7"
            ry="3"
            fill="#65a30d"
            transform="rotate(-35 47 58)"
          />
        </g>

        <g className="foodie-footer-veg foodie-footer-veg-two">
          <rect
            x="73"
            y="46"
            width="6"
            height="13"
            rx="3"
            fill="#e53935"
            transform="rotate(35 76 52)"
          />
        </g>

        <g className="foodie-footer-veg foodie-footer-veg-three">
          <ellipse
            cx="95"
            cy="61"
            rx="7"
            ry="3"
            fill="#eab308"
          />
        </g>

        {/* Rising steam */}

        <g
          fill="none"
          stroke="#93877c"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path
            className="foodie-footer-steam foodie-footer-steam-one"
            d="M 44 67 C 26 48 61 38 45 19"
          />

          <path
            className="foodie-footer-steam foodie-footer-steam-two"
            d="M 69 65 C 52 46 89 33 70 12"
          />

          <path
            className="foodie-footer-steam foodie-footer-steam-three"
            d="M 94 67 C 77 48 109 36 95 20"
          />
        </g>

        {/* Small golden sparks */}

        {Array.from({ length: 7 }, (_, i) => (
          <circle
            key={i}
            cx={28 + i * 13}
            cy={100 - (i % 3) * 14}
            r={i % 2 === 0 ? 1.5 : 1}
            fill="#f59e0b"
            className="foodie-footer-spark"
            style={{
              '--spark-delay': `${i * 0.24}s`,
            }}
          />
        ))}

      </svg>
    </span>
  );
}

// =====================================================
// ANIMATED CHILLI LOGO
// =====================================================

function FooterChilli() {
  const uid = useId().replace(/:/g, '');

  return (
    <span
      className="foodie-footer-chilli"
      aria-hidden="true"
    >
      <svg viewBox="0 0 55 85">
        <defs>
          <linearGradient
            id={`${uid}-chilli`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ff6255" />
            <stop offset="35%" stopColor="#e51b36" />
            <stop offset="100%" stopColor="#85071d" />
          </linearGradient>
        </defs>

        <path
          d="
            M 24 20
            C 17 8 25 3 34 5
            L 33 10
            C 25 8 25 14 29 20
          "
          fill="#478b31"
        />

        <path
          d="
            M 23 18
            C 4 22 8 42 16 54
            C 24 68 40 74 50 79
            C 35 61 36 52 40 39
            C 44 23 34 16 23 18
            Z
          "
          fill={`url(#${uid}-chilli)`}
        />

        <path
          d="M 20 27 Q 12 42 25 57"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

// =====================================================
// ANIMATED FOODIE BRAND
// =====================================================

function FooterBrand() {
  return (
    <button
      type="button"
      className="foodie-footer-brand"
      onClick={() => scrollToSection('hero')}
      aria-label="Foodie — Back to home"
    >
      <FooterWokLogo />

      <span className="foodie-footer-brand-content">

        <span className="foodie-footer-brand-row">

          <span
            className="foodie-footer-brand-name"
            aria-hidden="true"
          >
            {'FOODIE'.split('').map((letter, index) => (
              <span
                key={index}
                className="foodie-footer-letter"
                style={{
                  '--letter-delay': `${index * 0.13}s`,
                }}
              >
                {letter}
              </span>
            ))}
          </span>

          <FooterChilli />

        </span>

        <span className="foodie-footer-brand-subtitle">
          CHINESE KITCHEN BY THE SEA
        </span>

      </span>
    </button>
  );
}

// =====================================================
// CONTACT ITEM
// =====================================================

function ContactItem({
  icon: Icon,
  label,
  children,
  href,
  external = false,
}) {
  return (
    <div className="foodie-footer-contact-item">

      <span className="foodie-footer-contact-icon">
        <Icon size={18} aria-hidden="true" />
      </span>

      <div className="foodie-footer-contact-content">

        <span className="foodie-footer-contact-label">
          {label}
        </span>

        {href ? (
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={
              external
                ? 'noopener noreferrer'
                : undefined
            }
          >
            {children}
          </a>
        ) : (
          <p>{children}</p>
        )}

      </div>

    </div>
  );
}

// =====================================================
// MAIN FOOTER COMPONENT
// =====================================================

export default function Footer() {
  const year = new Date().getFullYear();

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(RESTAURANT.address);

  return (
    <footer
      id="footer"
      className="foodie-footer"
    >

      {/* Animated golden top border */}

      <div
        className="foodie-footer-top-border"
        aria-hidden="true"
      />

      {/* Decorative animated background */}

      <div
        className="foodie-footer-background"
        aria-hidden="true"
      >
        <div className="foodie-footer-glow foodie-footer-glow-one" />
        <div className="foodie-footer-glow foodie-footer-glow-two" />

        <div className="foodie-footer-pattern" />

        <div className="foodie-footer-orbit foodie-footer-orbit-one" />
        <div className="foodie-footer-orbit foodie-footer-orbit-two" />

        <FooterParticles />
      </div>

      <div className="foodie-footer-container">

        {/* ============================================
            RESERVATION BANNER
        ============================================ */}

        <div className="foodie-footer-reservation">

          <div className="foodie-footer-reservation-decoration" />

          <div className="foodie-footer-reservation-icon">
            <Utensils size={29} />
          </div>

          <div className="foodie-footer-reservation-content">

            <span>
              YOUR NEXT UNFORGETTABLE MEAL
            </span>

            <h2>
              Good Food. Great Company.
            </h2>

            <p>
              Bring your favourite people.
              We will take care of the feast.
            </p>

          </div>

          <button
            type="button"
            className="foodie-footer-reserve-button"
            onClick={() => scrollToSection('reserve')}
          >
            <CalendarDays size={18} />
            Reserve A Table
            <ArrowRight size={17} />
          </button>

        </div>

        {/* ============================================
            MAIN FOOTER GRID
        ============================================ */}

        <div className="foodie-footer-grid">

          {/* BRAND COLUMN */}

          <div className="foodie-footer-brand-column">

            <FooterBrand />

            <div className="foodie-footer-brand-divider">
              <span />
              <Flame size={15} />
              <span />
            </div>

            <p className="foodie-footer-description">
              Coastal Chinese kitchen by the sea,
              serving hand-pleated dim sum,
              wok-seared seafood, lacquered roast duck,
              and botanical cocktails daily.
            </p>

            <p className="foodie-footer-tagline">
              Inspired by the coast.
              Crafted with fire.
              Served with love.
            </p>

            <div className="foodie-footer-features">

              <span>
                <ChefHat size={15} />
                Chef Crafted
              </span>

              <span>
                <Flame size={15} />
                Wok Fresh
              </span>

              <span>
                <Waves size={15} />
                Coastal Dining
              </span>

            </div>

          </div>

          {/* QUICK LINKS COLUMN */}

          <nav
            className="foodie-footer-column"
            aria-label="Footer navigation"
          >

            <h3 className="foodie-footer-heading">
              Explore
            </h3>

            <div className="foodie-footer-heading-line" />

            <ul className="foodie-footer-links">

              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToSection(link.id)
                    }
                  >
                    <ChevronRight size={15} />
                    <span>{link.label}</span>
                  </button>

                </li>
              ))}

            </ul>

          </nav>

          {/* CONTACT COLUMN */}

          <div className="foodie-footer-column">

            <h3 className="foodie-footer-heading">
              Visit Us
            </h3>

            <div className="foodie-footer-heading-line" />

            <div className="foodie-footer-contacts">

              <ContactItem
                icon={MapPin}
                label="Our Location"
                href={mapsUrl}
                external
              >
                {RESTAURANT.address}
              </ContactItem>

              <ContactItem
                icon={Phone}
                label="Call Us"
                href={`tel:${RESTAURANT.phoneLink}`}
              >
                {RESTAURANT.phone}
              </ContactItem>

              <ContactItem
                icon={Mail}
                label="Email Us"
                href={`mailto:${RESTAURANT.email}`}
              >
                {RESTAURANT.email}
              </ContactItem>

              <ContactItem
                icon={Clock}
                label="Opening Hours"
              >
                {RESTAURANT.hours}
              </ContactItem>

            </div>

          </div>

        </div>

        {/* ============================================
            DECORATIVE DIVIDER
        ============================================ */}

        <div className="foodie-footer-divider">
          <span />
          <Flame size={18} />
          <span />
        </div>

        {/* ============================================
            COPYRIGHT AND BACK TO TOP
        ============================================ */}

        <div className="foodie-footer-bottom">

          <div className="foodie-footer-copyright">

            <p>
              © {year} FOODIE.
              All rights reserved.
            </p>

            <span>
             A Product of Vyntara Technologies
            </span>

          </div>

          <div className="foodie-footer-made-with">

            <span>Made with</span>

            <Heart
              size={15}
              className="foodie-footer-heart"
            />

            <span>and a little fire.</span>

            <Flame
              size={16}
              className="foodie-footer-small-fire"
            />

          </div>

          <button
            type="button"
            className="foodie-footer-back-top"
            onClick={() => {
              const reducedMotion =
                window.matchMedia(
                  '(prefers-reduced-motion: reduce)'
                ).matches;

              window.scrollTo({
                top: 0,
                behavior: reducedMotion
                  ? 'auto'
                  : 'smooth',
              });
            }}
            aria-label="Back to top"
          >
            <span>Back to Top</span>

            <span className="foodie-footer-back-top-icon">
              <ArrowUp size={19} />
            </span>
          </button>

        </div>

      </div>

    </footer>
  );
}
