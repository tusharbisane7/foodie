
'use client';

import React, {
  useState,
  useRef,
  useEffect,
  useId,
} from 'react';

import {
  Flame,
  ArrowRight,
  Plus,
  Check,
  Pause,
  Play,
  Sparkles,
  ChefHat,
  Users,
  Utensils,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react';

import { KITCHEN_CARDS } from '@/data/kitchenAndDining';
import { formatUSD, scrollToSection } from '@/lib/format';
import SafeImage from '@/components/ui/SafeImage';

import './FromTheKitchen.css';

// =====================================================
// CONFIGURATION
// =====================================================

const CARD_TO_TABLE_ID = [
  'tb-1',
  'tb-2',
  'tb-3',
  'tb-4',
];

const VIDEO_URL = '/videos/wok-cooking.mp4';

const EMBERS = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  size: `${2 + (i % 4)}px`,
  duration: `${5 + (i % 7)}s`,
  delay: `${-(i * 0.73)}s`,
  drift: `${i % 2 === 0 ? 65 : -65}px`,
  opacity: 0.35 + (i % 5) * 0.12,
}));

// =====================================================
// ANIMATED EMBER PARTICLES
// =====================================================

function EmberParticles() {
  return (
    <div className="ftk-embers" aria-hidden="true">
      {EMBERS.map((ember) => (
        <span
          key={ember.id}
          className="ftk-ember"
          style={{
            '--ember-left': ember.left,
            '--ember-size': ember.size,
            '--ember-duration': ember.duration,
            '--ember-delay': ember.delay,
            '--ember-drift': ember.drift,
            '--ember-opacity': ember.opacity,
          }}
        />
      ))}
    </div>
  );
}

// =====================================================
// 3D ANIMATED COOKING WOK
// =====================================================

function AnimatedWok() {
  const id = useId().replace(/:/g, '');

  return (
    <div className="ftk-wok-scene" aria-hidden="true">

      <div className="ftk-wok-orbit ftk-orbit-one" />
      <div className="ftk-wok-orbit ftk-orbit-two" />
      <div className="ftk-wok-orbit ftk-orbit-three" />

      <div className="ftk-wok-halo" />

      <div className="ftk-wok-platform" />

      <div className="ftk-wok-model">

        <svg
          viewBox="0 0 320 280"
          className="ftk-wok-svg"
        >
          <defs>
            <linearGradient
              id={`${id}-metal`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#a3a3a3" />
              <stop offset="25%" stopColor="#424242" />
              <stop offset="60%" stopColor="#141414" />
              <stop offset="100%" stopColor="#555555" />
            </linearGradient>

            <linearGradient
              id={`${id}-fire`}
              x1="0%"
              y1="100%"
              x2="0%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#ef2500" />
              <stop offset="45%" stopColor="#ff7800" />
              <stop offset="80%" stopColor="#ffcf33" />
              <stop offset="100%" stopColor="#fff4a3" />
            </linearGradient>

            <linearGradient
              id={`${id}-blue`}
              x1="0%"
              y1="100%"
              x2="0%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#153cff" />
              <stop offset="60%" stopColor="#00cfff" />
              <stop offset="100%" stopColor="#e0faff" />
            </linearGradient>

            <radialGradient id={`${id}-glow`}>
              <stop
                offset="0%"
                stopColor="#ff9a00"
                stopOpacity="0.65"
              />
              <stop
                offset="100%"
                stopColor="#ff3500"
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          {/* Ambient fire glow */}

          <ellipse
            cx="150"
            cy="200"
            rx="125"
            ry="75"
            fill={`url(#${id}-glow)`}
            className="ftk-svg-glow"
          />

          {/* Gas burner */}

          <ellipse
            cx="150"
            cy="238"
            rx="88"
            ry="19"
            fill="#111111"
            stroke="#696969"
            strokeWidth="2"
          />

          <ellipse
            cx="150"
            cy="229"
            rx="70"
            ry="13"
            fill="#272727"
            stroke="#454545"
            strokeWidth="4"
          />

          {/* Blue gas flames */}

          <g
            className="ftk-blue-flames"
            fill={`url(#${id}-blue)`}
          >
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`
                  M ${91 + i * 14} 230
                  Q ${84 + i * 14} 211
                    ${98 + i * 14} 193
                  Q ${109 + i * 14} 217
                    ${105 + i * 14} 230 Z
                `}
              />
            ))}
          </g>

          {/* Main orange fire */}

          <g fill={`url(#${id}-fire)`}>

            <path
              className="ftk-fire-left"
              d="
                M 74 222
                C 40 193 79 174 66 134
                C 105 154 99 177 111 190
                C 130 209 106 232 74 222
              "
            />

            <path
              className="ftk-fire-center"
              d="
                M 111 225
                C 80 187 139 173 132 113
                C 183 151 153 170 183 195
                C 200 225 151 246 111 225
              "
            />

            <path
              className="ftk-fire-right"
              d="
                M 181 222
                C 164 192 204 177 198 143
                C 239 176 234 210 213 225
                Z
              "
            />
          </g>

          {/* Cooking wok */}

          <g className="ftk-wok-body">

            <path
              d="
                M 213 146
                L 290 112
                Q 307 107 308 120
                L 233 165
                Z
              "
              fill="#292929"
              stroke="#737373"
              strokeWidth="2"
            />

            <path
              d="
                M 48 135
                Q 68 212 149 218
                Q 229 212 250 135
                Z
              "
              fill={`url(#${id}-metal)`}
              stroke="#797979"
              strokeWidth="2"
            />

            <ellipse
              cx="149"
              cy="135"
              rx="101"
              ry="25"
              fill="#141414"
              stroke="#a4a4a4"
              strokeWidth="4"
            />

            {/* Food inside the wok */}

            <g>
              <ellipse
                cx="121"
                cy="134"
                rx="18"
                ry="7"
                fill="#e4ad42"
              />

              <ellipse
                cx="157"
                cy="128"
                rx="14"
                ry="6"
                fill="#74ad3b"
              />

              <ellipse
                cx="179"
                cy="138"
                rx="20"
                ry="6"
                fill="#e44325"
              />

              <path
                d="M 98 139 Q 145 105 194 136"
                fill="none"
                stroke="#dfac60"
                strokeWidth="4"
                strokeLinecap="round"
              />

              <path
                d="M 105 145 Q 150 118 198 144"
                fill="none"
                stroke="#e8bc77"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Metallic reflection */}

            <path
              d="M 65 156 Q 94 198 145 204"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.22"
              strokeWidth="5"
              strokeLinecap="round"
            />

          </g>

          {/* Flying vegetables */}

          <g className="ftk-flying-vegetable ftk-veg-one">
            <ellipse
              cx="112"
              cy="100"
              rx="12"
              ry="5"
              fill="#84cc16"
              transform="rotate(-35 112 100)"
            />
          </g>

          <g className="ftk-flying-vegetable ftk-veg-two">
            <rect
              x="165"
              y="82"
              width="9"
              height="19"
              rx="4"
              fill="#ef4444"
              transform="rotate(35 165 82)"
            />
          </g>

          <g className="ftk-flying-vegetable ftk-veg-three">
            <ellipse
              cx="195"
              cy="109"
              rx="12"
              ry="5"
              fill="#facc15"
            />
          </g>

          {/* Rising steam */}

          <g
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
          >
            <path
              className="ftk-wok-steam ftk-steam-one"
              d="M 105 120 C 75 91 142 74 111 40"
            />

            <path
              className="ftk-wok-steam ftk-steam-two"
              d="M 150 115 C 125 86 183 66 155 27"
            />

            <path
              className="ftk-wok-steam ftk-steam-three"
              d="M 191 119 C 164 91 218 74 198 42"
            />
          </g>

        </svg>

      </div>

      <div className="ftk-wok-temperature">
        <Flame size={15} />
        <span>WOK HEI</span>
      </div>

      <span className="ftk-scene-spark ftk-spark-one" />
      <span className="ftk-scene-spark ftk-spark-two" />
      <span className="ftk-scene-spark ftk-spark-three" />

    </div>
  );
}

// =====================================================
// PREMIUM 3D FOOD CARD
// =====================================================

function KitchenCard({
  card,
  index,
  isAdded,
  isPending,
  canAdd,
  onAdd,
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    const element = cardRef.current;

    if (!element) return;

    const rect =
      event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width;

    const y =
      (event.clientY - rect.top) / rect.height;

    element.style.setProperty(
      '--rotate-x',
      `${(0.5 - y) * 14}deg`
    );

    element.style.setProperty(
      '--rotate-y',
      `${(x - 0.5) * 14}deg`
    );

    element.style.setProperty(
      '--glare-x',
      `${x * 100}%`
    );

    element.style.setProperty(
      '--glare-y',
      `${y * 100}%`
    );

    element.style.setProperty(
      '--card-lift',
      '-9px'
    );
  };

  const resetTilt = () => {
    const element = cardRef.current;

    if (!element) return;

    element.style.setProperty('--rotate-x', '0deg');
    element.style.setProperty('--rotate-y', '0deg');
    element.style.setProperty('--card-lift', '0px');
    element.style.setProperty('--glare-x', '50%');
    element.style.setProperty('--glare-y', '50%');
  };

  return (
    <div
      className="ftk-card-perspective"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        '--card-index': index,
      }}
    >
      <article
        ref={cardRef}
        className="ftk-3d-card"
      >
        <div className="ftk-card-glare" />

        <div className="ftk-card-media">

          <SafeImage
            src={card.image}
            alt={card.title}
            className="ftk-card-image"
          />

          <div className="ftk-card-image-overlay" />

          {card.badge && (
            <span className="ftk-pop-badge">
              <Sparkles size={12} />
              {card.badge}
            </span>
          )}

          <span className="ftk-card-number">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div
            className="ftk-dish-steam"
            aria-hidden="true"
          >
            <span className="ftk-steam-wisp-1" />
            <span className="ftk-steam-wisp-2" />
            <span className="ftk-steam-wisp-3" />
          </div>

          <div className="ftk-image-caption">
            <Flame size={13} />
            Fresh from the wok
          </div>

        </div>

        <div className="ftk-pop-content">

          <div className="ftk-card-category">
            <Utensils size={12} />
            Signature sharing feast
          </div>

          <div className="ftk-card-title-row">

            <h3>{card.title}</h3>

            <strong className="ftk-card-price">
              {formatUSD(card.price)}
            </strong>

          </div>

          {card.description && (
            <p className="ftk-card-description">
              {card.description}
            </p>
          )}

          <div className="ftk-card-features">

            <span>
              <Users size={14} />
              {card.serves || 'Serves 2–3'}
            </span>

            <span>
              <ChefHat size={14} />
              Made fresh
            </span>

          </div>

          <div className="ftk-card-footer">

            <button
              type="button"
              disabled={isPending || !canAdd}
              onClick={(event) =>
                onAdd(event, card, index)
              }
              className={`ftk-add-button ${
                isAdded ? 'ftk-added' : ''
              }`}
            >
              {isAdded ? (
                <>
                  <Check size={17} />
                  Added to Table
                </>
              ) : isPending ? (
                <>
                  <span className="ftk-spinner" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus size={17} />
                  Add to Table
                  <ArrowRight
                    size={15}
                    className="ftk-add-arrow"
                  />
                </>
              )}
            </button>

          </div>

        </div>

      </article>
    </div>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function FromTheKitchen({
  onAddItem,
}) {
  const [videoPlaying, setVideoPlaying] =
    useState(false);

  const [videoFailed, setVideoFailed] =
    useState(false);

  const [motionPaused, setMotionPaused] =
    useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [inView, setInView] =
    useState(false);

  const [addedIdx, setAddedIdx] =
    useState(null);

  const [pendingIdx, setPendingIdx] =
    useState(null);

  const [flyingPlate, setFlyingPlate] =
    useState(null);

  const [notification, setNotification] =
    useState(null);

  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const addLock = useRef(false);
  const addedTimer = useRef(null);
  const flyingTimer = useRef(null);
  const notificationTimer = useRef(null);

  const mountedRef = useRef(true);

  // ===================================================
  // CLEANUP
  // ===================================================

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      clearTimeout(addedTimer.current);
      clearTimeout(flyingTimer.current);
      clearTimeout(notificationTimer.current);
    };
  }, []);

  // ===================================================
  // REDUCED MOTION
  // ===================================================

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();

    media.addEventListener('change', update);

    return () => {
      media.removeEventListener('change', update);
    };
  }, []);

  // ===================================================
  // VIEWPORT DETECTION
  // Pause video outside viewport
  // ===================================================

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // ===================================================
  // BACKGROUND VIDEO MANAGEMENT
  // ===================================================

  useEffect(() => {
    const video = videoRef.current;

    if (!video || videoFailed) return;

    let cancelled = false;

    if (
      motionPaused ||
      reducedMotion ||
      !inView
    ) {
      video.pause();
    } else {
      video.play().catch(() => {
        if (!cancelled) {
          setVideoPlaying(false);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [
    motionPaused,
    reducedMotion,
    inView,
    videoFailed,
  ]);

  const toggleBackground = () => {
    if (reducedMotion) return;

    if (motionPaused) {
      setMotionPaused(false);

      if (videoRef.current && !videoFailed) {
        videoRef.current.play().catch(() => {});
      }
    } else if (!videoPlaying && !videoFailed) {
      videoRef.current?.play().catch(() => {});
    } else {
      setMotionPaused(true);
      videoRef.current?.pause();
    }
  };

  // ===================================================
  // NOTIFICATION
  // ===================================================

  const notify = (message, type = 'success') => {
    clearTimeout(notificationTimer.current);

    setNotification({
      message,
      type,
    });

    notificationTimer.current = setTimeout(() => {
      setNotification(null);
    }, 2600);
  };

  // ===================================================
  // ADD FEAST TO TABLE
  // ===================================================

  const handleAddFeast = async (
    event,
    card,
    index
  ) => {
    if (addLock.current) return;

    if (typeof onAddItem !== 'function') {
      notify(
        'Table ordering is currently unavailable.',
        'error'
      );

      return;
    }

    const tableItemId =
      card.tableItemId ||
      CARD_TO_TABLE_ID[index];

    if (!tableItemId) {
      notify(
        'This dish is not linked to the table menu.',
        'error'
      );

      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const targetElement =
      document.getElementById('set-table');

    const targetRect =
      targetElement?.getBoundingClientRect();

    const startX =
      rect.left + rect.width / 2;

    const startY =
      rect.top + rect.height / 2;

    const targetX = targetRect
      ? Math.max(
          35,
          Math.min(
            window.innerWidth - 35,
            targetRect.left +
              targetRect.width * 0.5
          )
        )
      : startX;

    const targetY = targetRect
      ? Math.max(
          35,
          Math.min(
            window.innerHeight - 35,
            targetRect.top + 80
          )
        )
      : Math.max(35, startY - 220);

    addLock.current = true;
    setPendingIdx(index);

    try {
      const result = await onAddItem(tableItemId);

      if (result === false) {
        throw new Error(
          'Unable to add this dish.'
        );
      }

      if (!mountedRef.current) return;

      clearTimeout(addedTimer.current);
      clearTimeout(flyingTimer.current);

      if (!reducedMotion && !motionPaused) {
        setFlyingPlate({
          id: Date.now(),
          image: card.image,
          x: startX,
          y: startY,
          flyX: `${targetX - startX}px`,
          flyY: `${targetY - startY}px`,
        });

        flyingTimer.current = setTimeout(() => {
          setFlyingPlate(null);
        }, 800);
      }

      setAddedIdx(index);

      notify(`${card.title} added to your table.`);

      addedTimer.current = setTimeout(() => {
        setAddedIdx(null);
      }, 1500);

    } catch (error) {
      if (mountedRef.current) {
        notify(
          error?.message ||
            'Unable to add this dish.',
          'error'
        );
      }
    } finally {
      addLock.current = false;

      if (mountedRef.current) {
        setPendingIdx(null);
      }
    }
  };

  const ambientPaused =
    motionPaused ||
    reducedMotion ||
    !inView;

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      ref={sectionRef}
      id="kitchen"
      className={`ftk-wrapper ${
        ambientPaused ? 'ftk-motion-paused' : ''
      }`}
    >

      {/* ============================================
          CINEMATIC BACKGROUND
      ============================================ */}

      <div
        className="ftk-video-stage"
        aria-hidden="true"
      >

        {!videoFailed && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            className="ftk-background-video"
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
            onError={() => {
              setVideoFailed(true);
              setVideoPlaying(false);
            }}
          >
            <source
              src={VIDEO_URL}
              type="video/mp4"
            />
          </video>
        )}

        <div className="ftk-ambient-light" />

        <div className="ftk-ember-glow ftk-glow-one" />
        <div className="ftk-ember-glow ftk-glow-two" />

        <div className="ftk-smoke ftk-smoke-one" />
        <div className="ftk-smoke ftk-smoke-two" />
        <div className="ftk-smoke ftk-smoke-three" />

        <div className="ftk-video-vignette" />

        <div className="ftk-background-grid" />

        <EmberParticles />

      </div>

      {/* ============================================
          FLYING FOOD PLATE
      ============================================ */}

      {flyingPlate && (
        <div
          key={flyingPlate.id}
          className="ftk-flying-plate"
          aria-hidden="true"
          style={{
            left: flyingPlate.x,
            top: flyingPlate.y,
            '--fly-x': flyingPlate.flyX,
            '--fly-y': flyingPlate.flyY,
          }}
        >
          <SafeImage
            src={flyingPlate.image}
            alt=""
            className="ftk-flying-image"
          />
        </div>
      )}

      {/* ============================================
          MAIN CONTENT
      ============================================ */}

      <div className="ftk-container">

        <div className="ftk-header">

          <div className="ftk-header-content">

            <div className="ftk-section-label">
              <span className="ftk-live-dot" />
              <Flame size={15} />
              FROM THE KITCHEN
            </div>

            <h2 className="ftk-heading">

              <span>CLEAN FLAVOURS,</span>

              <span className="ftk-heading-gold">
                FIERCE FIRE,
              </span>

              <span>
                HONEST INGREDIENTS
              </span>

            </h2>

            <div className="ftk-heading-line" />

            <p className="ftk-intro">
              Every sharing feast is wok-seared
              to order using day-boat coastal
              seafood, crisp market greens,
              and house-fermented sauces.
              Bold flavours, fresh ingredients
              and the unmistakable spirit
              of authentic Chinese cooking.
            </p>

            <div className="ftk-header-features">

              <span>
                <Flame size={17} />
                High Heat Cooking
              </span>

              <span>
                <ChefHat size={17} />
                Chef Crafted
              </span>

              <span>
                <Sparkles size={17} />
                Fresh Ingredients
              </span>

            </div>

            <div className="ftk-header-actions">

              <button
                type="button"
                className="ftk-menu-button"
                onClick={() =>
                  scrollToSection('menu-book')
                }
              >
                EXPLORE THE MENU
                <ArrowRight size={18} />
              </button>

              {!reducedMotion && (
                <button
                  type="button"
                  className="ftk-video-button"
                  onClick={toggleBackground}
                  aria-label={
                    motionPaused
                      ? 'Resume background motion'
                      : 'Control background motion'
                  }
                >
                  {motionPaused ||
                  (!videoPlaying && !videoFailed) ? (
                    <>
                      <Play size={16} />
                      Play Motion
                    </>
                  ) : (
                    <>
                      <Pause size={16} />
                      Pause Motion
                    </>
                  )}
                </button>
              )}

            </div>

          </div>

          {/* 3D animated cooking display */}

          <div className="ftk-header-visual">

            <AnimatedWok />

            <div className="ftk-visual-caption">

              <span className="ftk-caption-line" />

              <span>
                THE ART OF WOK COOKING
              </span>

              <span className="ftk-caption-line" />

            </div>

          </div>

        </div>

        {/* ==========================================
            SIGNATURE FEAST HEADER
        ========================================== */}

        <div className="ftk-feast-header">

          <div>

            <span className="ftk-feast-kicker">
              HANDCRAFTED WITH PASSION
            </span>

            <h3>Signature Sharing Feasts</h3>

          </div>

          <span className="ftk-feast-count">
            <Utensils size={15} />
            {KITCHEN_CARDS.length} Specialities
          </span>

        </div>

        {/* ==========================================
            RESPONSIVE FOOD CARDS
        ========================================== */}

        <div className="ftk-card-grid">

          {KITCHEN_CARDS.map((card, index) => (
            <KitchenCard
              key={card.id || card.title}
              card={card}
              index={index}
              isAdded={addedIdx === index}
              isPending={pendingIdx === index}
              canAdd={
                typeof onAddItem === 'function' &&
                Boolean(
                  card.tableItemId ||
                  CARD_TO_TABLE_ID[index]
                )
              }
              onAdd={handleAddFeast}
            />
          ))}

        </div>

        {/* ==========================================
            BOTTOM TABLE CTA
        ========================================== */}

        <div className="ftk-bottom-banner">

          <div className="ftk-bottom-icon">
            <Utensils size={27} />
          </div>

          <div className="ftk-bottom-content">

            <span>MAKE IT YOUR OWN</span>

            <h3>
              Your Table. Your Perfect Feast.
            </h3>

            <p>
              Choose your favourite dishes
              and create your own dining experience.
            </p>

          </div>

          <button
            type="button"
            className="ftk-table-button"
            onClick={() =>
              scrollToSection('set-table')
            }
          >
            <ShoppingBag size={18} />
            View Your Table
            <ArrowRight size={17} />
          </button>

        </div>

      </div>

      {/* ============================================
          TOAST NOTIFICATION
      ============================================ */}

      <div
        className={`ftk-toast ${
          notification ? 'ftk-toast-visible' : ''
        } ${
          notification?.type === 'error'
            ? 'ftk-toast-error'
            : ''
        }`}
        role="status"
        aria-live="polite"
      >
        {notification?.type === 'error' ? (
          <AlertCircle size={19} />
        ) : (
          <Check size={19} />
        )}

        <span>
          {notification?.message || ''}
        </span>
      </div>

    </section>
  );
}
