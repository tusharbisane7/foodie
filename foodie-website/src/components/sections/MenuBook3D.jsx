'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useId,
} from 'react';

import {
  Flame,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Search,
  ShoppingBag,
  X,
  Trash2,
  ArrowRight,
  BookOpen,
  Utensils,
  CheckCircle2,
  ChefHat,
  RotateCcw,
  ShoppingCart,
  Info,
} from 'lucide-react';

import { MENU_SPREADS } from '@/data/menuSpreads';
import { formatUSD } from '@/lib/format';
import SafeImage from '@/components/ui/SafeImage';

import './MenuBook3D.css';

// =====================================================
// CONFIGURATION
// =====================================================

const FLIP_DURATION = 720;
const OPEN_DURATION = 650;

function normalizeItem(item, spread, index) {
  return {
    ...item,
    category: spread.tab,
    chapter: spread.chapter,
    cartId: String(item.id ?? `${spread.id}-${index}`),
  };
}

const ALL_ITEMS = MENU_SPREADS.flatMap((spread) =>
  spread.items.map((item, index) =>
    normalizeItem(item, spread, index)
  )
);

// =====================================================
// INDEPENDENT FOODIE BRAND
// NO NAVBAR IMPORT REQUIRED
// =====================================================

function FoodieBrand({ variant = 'cover' }) {
  const id = useId().replace(/:/g, '');

  const metalId = `${id}-metal`;
  const fireId = `${id}-fire`;
  const blueId = `${id}-blue`;
  const glowId = `${id}-glow`;
  const steamId = `${id}-steam`;
  const chilliId = `${id}-chilli`;

  return (
    <span className={`fmb-brand fmb-brand-${variant}`}>
      <span className="fmb-brand-wok">
        <svg
          viewBox="0 0 120 140"
          className="fmb-brand-wok-svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={metalId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#cbd5e1" />
              <stop offset="65%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>

            <linearGradient
              id={fireId}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#fff7ad" />
              <stop offset="35%" stopColor="#facc15" />
              <stop offset="70%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>

            <linearGradient
              id={blueId}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>

            <radialGradient id={glowId}>
              <stop
                offset="0%"
                stopColor="#fbbf24"
                stopOpacity="0.8"
              />
              <stop
                offset="100%"
                stopColor="#f97316"
                stopOpacity="0"
              />
            </radialGradient>

            <linearGradient
              id={steamId}
              x1="0%"
              y1="100%"
              x2="0%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor="#ffffff"
                stopOpacity="0.9"
              />
              <stop
                offset="100%"
                stopColor="#ffffff"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* Burner glow */}

          <ellipse
            className="fmb-brand-burner-glow"
            cx="53"
            cy="103"
            rx="45"
            ry="30"
            fill={`url(#${glowId})`}
          />

          {/* Burner shadow */}

          <ellipse
            cx="53"
            cy="124"
            rx="37"
            ry="7"
            fill="#000000"
            opacity="0.3"
          />

          {/* Burner base */}

          <path
            d="M23 111 L23 120 Q53 132 83 120 L83 111 Z"
            fill="#1e293b"
            stroke="#64748b"
            strokeWidth="1.5"
          />

          <ellipse
            cx="53"
            cy="111"
            rx="30"
            ry="8"
            fill="#334155"
            stroke="#94a3b8"
          />

          <ellipse
            className="fmb-brand-burner-ring"
            cx="53"
            cy="110"
            rx="21"
            ry="5"
            fill="#38bdf8"
            opacity="0.8"
          />

          {/* Blue gas flames */}

          <g className="fmb-brand-blue-fire">
            {[28, 40, 52, 64, 76].map((x) => (
              <path
                key={x}
                d="M-6 0 Q-10 -9 0 -23 Q-1 -12 6 -7 Q10 -2 4 2 Z"
                transform={`translate(${x} 111)`}
                fill={`url(#${blueId})`}
              />
            ))}
          </g>

          {/* Left flame */}

          <g className="fmb-brand-fire-left">
            <path
              d="M22 109 C10 95 29 88 24 75 C43 89 45 100 36 109 Z"
              fill={`url(#${fireId})`}
            />
          </g>

          {/* Center flame */}

          <g className="fmb-brand-fire-center">
            <path
              d="M40 109 C25 95 51 85 49 67 C73 87 75 99 61 109 Z"
              fill={`url(#${fireId})`}
            />

            <path
              d="M48 109 C42 99 55 94 54 84 C66 98 64 105 59 109 Z"
              fill="#fff7ad"
            />
          </g>

          {/* Right flame */}

          <g className="fmb-brand-fire-right">
            <path
              d="M66 109 C55 98 77 90 75 77 C91 91 91 102 81 109 Z"
              fill={`url(#${fireId})`}
            />
          </g>

          {/* Floating fire particles */}

          <g>
            {Array.from({ length: 12 }, (_, index) => (
              <circle
                key={index}
                className="fmb-brand-fire-particle"
                cx={22 + ((index * 17) % 54)}
                cy={76 + ((index * 7) % 18)}
                r={index % 3 === 0 ? 1.8 : 1.1}
                fill={
                  ['#facc15', '#fb923c', '#fde68a', '#ffffff'][
                    index % 4
                  ]
                }
                style={{
                  '--spark-delay': `${index * 0.19}s`,
                  '--spark-duration': `${1.3 + (index % 4) * 0.3}s`,
                  '--spark-drift': `${index % 2 === 0 ? 12 : -12}px`,
                }}
              />
            ))}
          </g>

          {/* Cooking wok */}

          <g className="fmb-brand-cooking-wok">
            <path
              d="M84 75 L112 60"
              stroke={`url(#${metalId})`}
              strokeWidth="8"
              strokeLinecap="round"
            />

            <path
              d="M101 66 L114 59"
              stroke="#1e293b"
              strokeWidth="9"
              strokeLinecap="round"
            />

            <path
              d="M9 66 Q51 79 94 66 C89 89 73 99 52 99 C31 99 15 89 9 66 Z"
              fill={`url(#${metalId})`}
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />

            <ellipse
              cx="51.5"
              cy="66"
              rx="42.5"
              ry="9"
              fill="#1f2937"
              stroke="#e2e8f0"
              strokeWidth="2"
            />

            {/* Food inside wok */}

            <path
              d="M22 65 Q32 54 44 65"
              fill="none"
              stroke="#84cc16"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <path
              d="M43 67 Q54 54 66 65"
              fill="none"
              stroke="#facc15"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <path
              d="M65 65 Q76 56 82 65"
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M17 77 Q30 92 50 93"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              opacity="0.5"
              strokeLinecap="round"
            />
          </g>

          {/* Rising steam */}

          <g className="fmb-brand-steam-container">
            <path
              className="fmb-brand-steam fmb-brand-steam-one"
              d="M29 60 C14 46 44 36 29 22 S20 9 30 2"
              stroke={`url(#${steamId})`}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            <path
              className="fmb-brand-steam fmb-brand-steam-two"
              d="M52 60 C38 46 67 36 52 22 S44 9 53 1"
              stroke={`url(#${steamId})`}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            <path
              className="fmb-brand-steam fmb-brand-steam-three"
              d="M75 60 C61 46 89 36 75 22 S66 9 76 5"
              stroke={`url(#${steamId})`}
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Floating herbs */}

          <g className="fmb-brand-floating-herb">
            <ellipse
              cx="38"
              cy="45"
              rx="5"
              ry="2.5"
              fill="#84cc16"
              transform="rotate(-25 38 45)"
            />

            <ellipse
              cx="65"
              cy="37"
              rx="5"
              ry="2.5"
              fill="#22c55e"
              transform="rotate(30 65 37)"
            />

            <circle
              cx="53"
              cy="30"
              r="3"
              fill="#facc15"
            />
          </g>
        </svg>
      </span>

      {/* Brand text */}

      <span className="fmb-brand-content">
        <span className="fmb-brand-row">
          <span
            className="fmb-brand-name"
            aria-label="FOODIE"
          >
            {'FOODIE'.split('').map((letter, index) => (
              <span
                key={index}
                className="fmb-brand-letter"
                aria-hidden="true"
                style={{
                  '--letter-delay': `${index * 75}ms`,
                }}
              >
                {letter}
              </span>
            ))}
          </span>

          {/* Red chilli logo */}

          <svg
            viewBox="0 0 65 90"
            className="fmb-brand-chilli"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={chilliId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ff6b6b" />
                <stop offset="45%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
            </defs>

            <path
              d="M35 23 C40 12 36 6 29 3"
              stroke="#65a30d"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />

            <path
              d="M25 21 C38 15 51 24 51 38 C50 58 31 77 7 86 C19 72 24 60 20 45 C16 32 18 25 25 21 Z"
              fill={`url(#${chilliId})`}
            />

            <path
              d="M24 22 Q35 14 45 24 L39 29 L32 25 L25 29 Z"
              fill="#65a30d"
            />

            <path
              d="M28 34 Q24 47 30 56"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              opacity="0.4"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <span className="fmb-brand-subtitle">
          CHINESE KITCHEN BY THE SEA
        </span>
      </span>
    </span>
  );
}

// =====================================================
// LEFT PHOTO PAGE
// =====================================================

function LeftPhotoPage({ spread, pageNumber }) {
  return (
    <div className="fmb-photo-page">
      <SafeImage
        src={spread.leftImage}
        alt={spread.leftTitle}
        className="fmb-cover-photo"
      />

      <div className="fmb-photo-overlay" />
      <div className="fmb-photo-frame" />

      <div className="fmb-photo-brand">
        <FoodieBrand variant="photo" />
      </div>

      <div className="fmb-photo-content">
        <span className="fmb-chapter">
          {spread.chapter}
        </span>

        <h3>{spread.leftTitle}</h3>

        <div className="fmb-gold-line" />

        <p>{spread.leftSubtitle}</p>

        <div className="fmb-photo-tag">
          <ChefHat size={15} />
          Crafted with passion
        </div>
      </div>

      <span className="fmb-photo-number">
        {String(pageNumber).padStart(2, '0')}
      </span>
    </div>
  );
}

// =====================================================
// QUANTITY CONTROL
// =====================================================

function QuantityControl({
  item,
  quantity,
  onAdd,
  onRemove,
  disabled = false,
}) {
  return (
    <div className="fmb-quantity">
      <button
        type="button"
        disabled={disabled}
        onClick={() => onRemove(item.cartId)}
        aria-label={`Remove one ${item.name}`}
      >
        <Minus size={14} />
      </button>

      <span>{quantity}</span>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onAdd(item)}
        aria-label={`Add one ${item.name}`}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

// =====================================================
// MENU ITEM
// =====================================================

function MenuItem({
  item,
  quantity = 0,
  onAdd,
  onRemove,
  decorative = false,
}) {
  const image = item.image || item.imageUrl;
  const unavailable = item.available === false;

  return (
    <article
      className={`fmb-menu-item ${
        unavailable ? 'fmb-unavailable' : ''
      }`}
    >
      {image && (
        <div className="fmb-item-image">
          <SafeImage
            src={image}
            alt={item.name}
            className="fmb-food-image"
          />
        </div>
      )}

      <div className="fmb-item-details">
        <div className="fmb-item-heading">
          <h4>{item.name}</h4>

          {item.spicy === true && (
            <Flame
              size={15}
              className="fmb-spicy-icon"
              aria-label="Spicy"
            />
          )}

          {item.veg === true && (
            <span
              className="fmb-veg-icon"
              title="Vegetarian"
              aria-label="Vegetarian"
            />
          )}
        </div>

        <p>{item.desc || item.description}</p>

        <div className="fmb-item-bottom">
          <strong className="fmb-price">
            {formatUSD(item.price)}
          </strong>

          {!decorative &&
            (unavailable ? (
              <span className="fmb-sold-out">
                Unavailable
              </span>
            ) : quantity > 0 ? (
              <QuantityControl
                item={item}
                quantity={quantity}
                onAdd={onAdd}
                onRemove={onRemove}
              />
            ) : (
              <button
                type="button"
                className="fmb-add-button"
                onClick={() => onAdd(item)}
                aria-label={`Add ${item.name}`}
              >
                <Plus size={15} />
                Add
              </button>
            ))}
        </div>
      </div>
    </article>
  );
}

// =====================================================
// RIGHT MENU PAGE
// =====================================================

function RightMenuPage({
  spread,
  cart = [],
  onAdd,
  onRemove,
  onFlipNext,
  pageNumber,
  decorative = false,
}) {
  return (
    <div className="fmb-paper-page">
      <div className="fmb-paper-border" />

      <span className="fmb-corner fmb-corner-tl" />
      <span className="fmb-corner fmb-corner-tr" />
      <span className="fmb-corner fmb-corner-bl" />
      <span className="fmb-corner fmb-corner-br" />

      <div className="fmb-paper-header">
        <div className="fmb-paper-brand">
          <FoodieBrand variant="paper" />
        </div>

        <h3>{spread.rightTitle}</h3>

        <div className="fmb-paper-divider">
          <span />
          <Utensils size={15} />
          <span />
        </div>
      </div>

      <div className="fmb-menu-list">
        {spread.items.map((item, index) => {
          const normalized = normalizeItem(
            item,
            spread,
            index
          );

          const quantity =
            cart.find(
              (entry) =>
                entry.cartId === normalized.cartId
            )?.quantity || 0;

          return (
            <MenuItem
              key={normalized.cartId}
              item={normalized}
              quantity={quantity}
              onAdd={onAdd}
              onRemove={onRemove}
              decorative={decorative}
            />
          );
        })}
      </div>

      <footer className="fmb-paper-footer">
        <span>Made fresh. Served with love.</span>

        <span>
          {String(pageNumber).padStart(2, '0')}
        </span>
      </footer>

      {!decorative && onFlipNext && (
        <button
          type="button"
          className="fmb-page-curl"
          onClick={onFlipNext}
          aria-label="Turn to next page"
          title="Turn to next page"
        >
          <ChevronRight size={17} />
        </button>
      )}
    </div>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function MenuBook3D({
  onAddItem,
  onPlaceOrder,
}) {
  const [bookState, setBookState] = useState('closed');
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [flip, setFlip] = useState(null);

  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [instructions, setInstructions] = useState('');
  const [tableNumber, setTableNumber] = useState('');

  const [toast, setToast] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const animationTimer = useRef(null);
  const toastTimer = useRef(null);
  const touchStart = useRef(null);
  const animationLock = useRef(false);
  const orderLock = useRef(false);
  const cartDialog = useRef(null);

  // ===================================================
  // CART CALCULATIONS
  // ===================================================

  const totalItems = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          sum + Number(item.price) * item.quantity,
        0
      ),
    [cart]
  );

  // ===================================================
  // SEARCH
  // ===================================================

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return [];

    return ALL_ITEMS.filter((item) =>
      [
        item.name,
        item.desc,
        item.description,
        item.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  const currentSpread = MENU_SPREADS[spreadIdx];

  const staticLeftSpread =
    flip?.dir === 'prev'
      ? MENU_SPREADS[flip.to]
      : currentSpread;

  const staticRightSpread =
    flip?.dir === 'next'
      ? MENU_SPREADS[flip.to]
      : currentSpread;

  // ===================================================
  // CLEANUP
  // ===================================================

  useEffect(() => {
    return () => {
      clearTimeout(animationTimer.current);
      clearTimeout(toastTimer.current);
    };
  }, []);

  // ===================================================
  // TOAST NOTIFICATION
  // ===================================================

  const notify = (message) => {
    clearTimeout(toastTimer.current);

    setToast(message);

    toastTimer.current = setTimeout(() => {
      setToast('');
    }, 2400);
  };

  // ===================================================
  // REDUCED MOTION
  // ===================================================

  const reducedMotion = () =>
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

  // ===================================================
  // OPEN MENU BOOK
  // ===================================================

  const handleOpenBook = () => {
    if (
      bookState !== 'closed' ||
      animationLock.current
    ) {
      return;
    }

    if (reducedMotion()) {
      setBookState('open');
      return;
    }

    animationLock.current = true;

    setBookState('opening');

    animationTimer.current = setTimeout(() => {
      setBookState('open');
      animationLock.current = false;
    }, OPEN_DURATION);
  };

  // ===================================================
  // CLOSE MENU BOOK
  // ===================================================

  const handleCloseBook = () => {
    clearTimeout(animationTimer.current);

    animationLock.current = false;

    setFlip(null);
    setSearch('');
    setBookState('closed');
  };

  // ===================================================
  // 3D PAGE FLIPPING
  // ===================================================

  const flipTo = (targetIdx, forcedDir) => {
    if (
      animationLock.current ||
      !MENU_SPREADS[targetIdx]
    ) {
      return;
    }

    setSearch('');

    if (targetIdx === spreadIdx) return;

    if (reducedMotion()) {
      setSpreadIdx(targetIdx);
      return;
    }

    const dir =
      forcedDir ||
      (targetIdx > spreadIdx ? 'next' : 'prev');

    animationLock.current = true;

    setFlip({
      dir,
      from: spreadIdx,
      to: targetIdx,
    });

    animationTimer.current = setTimeout(() => {
      setSpreadIdx(targetIdx);
      setFlip(null);
      animationLock.current = false;
    }, FLIP_DURATION);
  };

  const handleNext = () => {
    flipTo(
      (spreadIdx + 1) % MENU_SPREADS.length,
      'next'
    );
  };

  const handlePrev = () => {
    flipTo(
      (spreadIdx - 1 + MENU_SPREADS.length) %
        MENU_SPREADS.length,
      'prev'
    );
  };

  // ===================================================
  // MOBILE SWIPE
  // ===================================================

  const handleTouchStart = (event) => {
    if (
      event.target.closest(
        'button, input, textarea, a'
      )
    ) {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const dx =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const dy =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    touchStart.current = null;

    if (
      Math.abs(dx) < 65 ||
      Math.abs(dx) < Math.abs(dy) * 1.5
    ) {
      return;
    }

    if (dx > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  // ===================================================
  // KEYBOARD NAVIGATION
  // ===================================================

  const handleKeyboard = (event) => {
    if (
      event.target !== event.currentTarget ||
      bookState !== 'open' ||
      search.trim()
    ) {
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  // ===================================================
  // ADD TO CART
  // ===================================================

  const handleAddToCart = (item) => {
    if (
      item.available === false ||
      !Number.isFinite(Number(item.price)) ||
      Number(item.price) < 0 ||
      orderLock.current
    ) {
      return;
    }

    setOrderSuccess(false);
    setOrderError('');

    setCart((previous) => {
      const existing = previous.find(
        (entry) => entry.cartId === item.cartId
      );

      if (existing) {
        return previous.map((entry) =>
          entry.cartId === item.cartId
            ? {
                ...entry,
                quantity: entry.quantity + 1,
              }
            : entry
        );
      }

      return [
        ...previous,
        {
          ...item,
          quantity: 1,
        },
      ];
    });

    notify(`${item.name} added to order`);
  };

  // ===================================================
  // DECREASE QUANTITY
  // ===================================================

  const handleDecrease = (cartId) => {
    if (orderLock.current) return;

    setCart((previous) =>
      previous
        .map((item) =>
          item.cartId === cartId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // ===================================================
  // REMOVE ITEM
  // ===================================================

  const handleRemove = (cartId) => {
    if (orderLock.current) return;

    setCart((previous) =>
      previous.filter(
        (item) => item.cartId !== cartId
      )
    );
  };

  // ===================================================
  // CLEAR CART
  // ===================================================

  const handleClearCart = () => {
    if (orderLock.current) return;

    setCart([]);
    setOrderError('');

    notify('Order cleared');
  };

  // ===================================================
  // ADD DISHES TO 3D TABLE
  // ===================================================

  const handleAddToTable = async () => {
    if (
      !cart.length ||
      typeof onAddItem !== 'function' ||
      orderLock.current
    ) {
      return;
    }

    if (cart.some((item) => item.id == null)) {
      setOrderError(
        'Some dishes are missing their 3D table item ID.'
      );

      return;
    }

    orderLock.current = true;

    setSubmitting(true);
    setOrderError('');

    try {
      for (const item of cart) {
        for (let i = 0; i < item.quantity; i++) {
          await onAddItem(item.id);

          setCart((previous) =>
            previous
              .map((entry) =>
                entry.cartId === item.cartId
                  ? {
                      ...entry,
                      quantity: entry.quantity - 1,
                    }
                  : entry
              )
              .filter((entry) => entry.quantity > 0)
          );
        }
      }

      setCartOpen(false);

      notify(
        'Selected dishes added to your 3D table'
      );

      requestAnimationFrame(() => {
        document
          .getElementById('set-table')
          ?.scrollIntoView({
            behavior: reducedMotion()
              ? 'auto'
              : 'smooth',
            block: 'start',
          });
      });
    } catch {
      setOrderError(
        'Some dishes could not be transferred. Remaining dishes are still in your cart.'
      );
    } finally {
      orderLock.current = false;
      setSubmitting(false);
    }
  };

  // ===================================================
  // DIRECT ORDER SUBMISSION
  // ===================================================

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!cart.length || orderLock.current) return;

    if (typeof onPlaceOrder !== 'function') {
      setOrderError(
        'Online ordering is not connected yet. You can add your dishes to the 3D table instead.'
      );

      return;
    }

    if (cart.some((item) => item.id == null)) {
      setOrderError(
        'Some dishes are missing their order item ID.'
      );

      return;
    }

    if (!tableNumber.trim()) {
      setOrderError(
        'Please enter your table number.'
      );

      return;
    }

    orderLock.current = true;

    setSubmitting(true);
    setOrderError('');

    const orderData = {
      tableNumber: tableNumber.trim(),

      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
      })),

      totalItems,

      subtotal: Number(subtotal.toFixed(2)),

      instructions: instructions.trim(),

      source: 'menu-book',
    };

    try {
      const result = await onPlaceOrder(orderData);

      if (
        result === false ||
        result?.success === false
      ) {
        throw new Error(
          result?.message || 'Unable to place order.'
        );
      }

      setOrderSuccess(true);
      setCart([]);
      setInstructions('');

      notify('Your order has been submitted');
    } catch (error) {
      setOrderError(
        error?.message ||
          'Unable to submit your order. Please try again.'
      );
    } finally {
      orderLock.current = false;
      setSubmitting(false);
    }
  };

  // ===================================================
  // CART DIALOG
  // ===================================================

  useEffect(() => {
    const dialog = cartDialog.current;

    if (!dialog) return;

    if (cartOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!cartOpen && dialog.open) {
      dialog.close();
    }
  }, [cartOpen]);

  const openCart = () => {
    setOrderError('');
    setCartOpen(true);
  };

  if (!currentSpread) return null;

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      id="menu-book"
      className="fmb-section"
    >
      <div className="fmb-container">

        {/* SECTION HEADER */}

        <header className="fmb-section-header">
          <div className="fmb-section-kicker">
            <span />
            <Flame size={16} />
            THE FOODIE EXPERIENCE
            <span />
          </div>

          <h2>
            Explore Our <em>Menu.</em>
          </h2>

          <p>
            Discover coastal flavours, signature dishes
            and freshly prepared Chinese cuisine.
          </p>

          <div className="fmb-feature-tags">
            <span>
              <BookOpen size={15} />
              Interactive Menu
            </span>

            <span>
              <ChefHat size={15} />
              Freshly Prepared
            </span>

            <span>
              <ShoppingBag size={15} />
              Direct Ordering
            </span>
          </div>
        </header>

        {/* CLOSED MENU BOOK */}

        {bookState !== 'open' ? (
          <div className="fmb-cover-stage">
            <div className="fmb-cover-shadow" />

            <button
              type="button"
              onClick={handleOpenBook}
              disabled={bookState === 'opening'}
              className={`fmb-book-cover ${
                bookState === 'opening'
                  ? 'fmb-cover-opening'
                  : ''
              }`}
            >
              <span className="fmb-cover-pages" />
              <span className="fmb-cover-spine" />
              <span className="fmb-cover-border" />

              <span className="fmb-cover-ornament">
                ✦
              </span>

              {/* INDEPENDENT FOODIE LOGO */}

              <span className="fmb-cover-brand">
                <FoodieBrand variant="cover" />
              </span>

              <span className="fmb-cover-rule" />

              <span className="fmb-cover-title">
                The Menu
              </span>

              <span className="fmb-cover-caption">
                A journey through flavour
              </span>

              <span className="fmb-cover-action">
                <BookOpen size={17} />

                {bookState === 'opening'
                  ? 'Opening Menu...'
                  : 'Open Menu'}

                <ArrowRight size={16} />
              </span>

              <span className="fmb-cover-edition">
                SIGNATURE COLLECTION
              </span>
            </button>

            <p className="fmb-cover-hint">
              Tap the cover to explore our kitchen
            </p>

            {totalItems > 0 && (
              <button
                type="button"
                className="fmb-cart-trigger"
                onClick={openCart}
              >
                <ShoppingBag size={17} />

                View Order ({totalItems})
              </button>
            )}
          </div>
        ) : (
          <div className="fmb-open-content">

            {/* SEARCH AND CART TOOLBAR */}

            <div className="fmb-toolbar">
              <div className="fmb-search">
                <Search size={19} />

                <input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search your favourite dish..."
                  aria-label="Search menu dishes"
                  disabled={!!flip}
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              <button
                type="button"
                className="fmb-cart-trigger"
                onClick={openCart}
              >
                <ShoppingBag size={18} />

                <span>My Order</span>

                <strong>{totalItems}</strong>
              </button>
            </div>

            {/* CATEGORY NAVIGATION */}

            <nav
              className="fmb-categories"
              aria-label="Menu categories"
            >
              {MENU_SPREADS.map((spread, index) => (
                <button
                  type="button"
                  key={spread.id}
                  disabled={!!flip}
                  aria-pressed={
                    index === spreadIdx &&
                    !search.trim()
                  }
                  onClick={() => flipTo(index)}
                  className={
                    index === spreadIdx &&
                    !search.trim()
                      ? 'fmb-category-active'
                      : ''
                  }
                >
                  {spread.tab}
                </button>
              ))}
            </nav>

            {/* SEARCH RESULTS */}

            {search.trim() ? (
              <div className="fmb-search-results">
                <div className="fmb-results-heading">
                  <h3>Search Results</h3>

                  <span>
                    {searchResults.length} dishes found
                  </span>
                </div>

                {searchResults.length ? (
                  <div className="fmb-results-grid">
                    {searchResults.map((item) => (
                      <MenuItem
                        key={item.cartId}
                        item={item}
                        quantity={
                          cart.find(
                            (entry) =>
                              entry.cartId === item.cartId
                          )?.quantity || 0
                        }
                        onAdd={handleAddToCart}
                        onRemove={handleDecrease}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="fmb-empty">
                    <Search size={38} />

                    <h3>No dishes found</h3>

                    <p>
                      Try searching for another dish.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSearch('')}
                    >
                      Browse Menu
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>

                {/* DESKTOP 3D BOOK */}

                <div
                  className="fmb-book-stage"
                  tabIndex={0}
                  onKeyDown={handleKeyboard}
                  aria-label="Interactive menu book. Use arrow keys to turn pages."
                >
                  <div
                    className={`fmb-desktop-book ${
                      flip ? 'fmb-is-flipping' : ''
                    }`}
                  >
                    <div
                      className="fmb-book-static"
                      inert={flip ? true : undefined}
                    >
                      <LeftPhotoPage
                        spread={staticLeftSpread}
                        pageNumber={
                          (flip?.dir === 'prev'
                            ? flip.to
                            : spreadIdx) *
                            2 +
                          1
                        }
                      />

                      <RightMenuPage
                        spread={staticRightSpread}
                        cart={cart}
                        onAdd={handleAddToCart}
                        onRemove={handleDecrease}
                        onFlipNext={handleNext}
                        pageNumber={
                          (flip?.dir === 'next'
                            ? flip.to
                            : spreadIdx) *
                            2 +
                          2
                        }
                      />
                    </div>

                    <div className="fmb-book-binding" />

                    {/* ANIMATED TURNING PAGE */}

                    {flip && (
                      <div
                        className={`fmb-turning-leaf fmb-turn-${flip.dir}`}
                        aria-hidden="true"
                        inert
                      >
                        <div className="fmb-leaf-front">
                          {flip.dir === 'next' ? (
                            <RightMenuPage
                              spread={
                                MENU_SPREADS[flip.from]
                              }
                              pageNumber={
                                flip.from * 2 + 2
                              }
                              decorative
                            />
                          ) : (
                            <LeftPhotoPage
                              spread={
                                MENU_SPREADS[flip.from]
                              }
                              pageNumber={
                                flip.from * 2 + 1
                              }
                            />
                          )}
                        </div>

                        <div className="fmb-leaf-back">
                          {flip.dir === 'next' ? (
                            <LeftPhotoPage
                              spread={
                                MENU_SPREADS[flip.to]
                              }
                              pageNumber={
                                flip.to * 2 + 1
                              }
                            />
                          ) : (
                            <RightMenuPage
                              spread={
                                MENU_SPREADS[flip.to]
                              }
                              pageNumber={
                                flip.to * 2 + 2
                              }
                              decorative
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* MOBILE MENU BOOK */}

                  <div
                    className="fmb-mobile-book"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onTouchCancel={() => {
                      touchStart.current = null;
                    }}
                  >
                    <div
                      key={spreadIdx}
                      className="fmb-mobile-page"
                      inert={flip ? true : undefined}
                    >
                      <LeftPhotoPage
                        spread={currentSpread}
                        pageNumber={spreadIdx * 2 + 1}
                      />

                      <RightMenuPage
                        spread={currentSpread}
                        cart={cart}
                        onAdd={handleAddToCart}
                        onRemove={handleDecrease}
                        onFlipNext={handleNext}
                        pageNumber={spreadIdx * 2 + 2}
                      />
                    </div>

                    <p className="fmb-swipe-hint">
                      Swipe left or right to change pages
                    </p>
                  </div>
                </div>

                {/* PAGE NAVIGATION */}

                <div className="fmb-navigation">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={!!flip}
                    className="fmb-nav-button"
                  >
                    <ChevronLeft size={18} />
                    Previous
                  </button>

                  <div className="fmb-page-indicator">
                    <strong>
                      {String(spreadIdx + 1).padStart(
                        2,
                        '0'
                      )}
                    </strong>

                    <span>/</span>

                    <span>
                      {String(
                        MENU_SPREADS.length
                      ).padStart(2, '0')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!!flip}
                    className="fmb-nav-button fmb-next-button"
                  >
                    Next Page

                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* PAGINATION DOTS */}

                <div className="fmb-pagination-dots">
                  {MENU_SPREADS.map((spread, index) => (
                    <button
                      type="button"
                      key={spread.id}
                      disabled={!!flip}
                      aria-label={`Open ${spread.tab}`}
                      aria-current={
                        index === spreadIdx
                          ? 'page'
                          : undefined
                      }
                      onClick={() => flipTo(index)}
                      className={
                        index === spreadIdx
                          ? 'fmb-dot-active'
                          : ''
                      }
                    />
                  ))}
                </div>
              </>
            )}

            {/* CLOSE BOOK */}

            <button
              type="button"
              className="fmb-close-book"
              onClick={handleCloseBook}
            >
              <BookOpen size={16} />
              Close Menu Book
            </button>
          </div>
        )}

        {/* FLOATING ORDER BAR */}

        {totalItems > 0 && !cartOpen && (
          <div className="fmb-order-bar">
            <div className="fmb-order-bar-icon">
              <ShoppingBag size={23} />

              <span>{totalItems}</span>
            </div>

            <div className="fmb-order-bar-details">
              <small>
                {totalItems} selected items
              </small>

              <strong>
                {formatUSD(subtotal)}
              </strong>
            </div>

            <button
              type="button"
              onClick={openCart}
            >
              View Order

              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* CART DRAWER */}

        <dialog
          ref={cartDialog}
          className="fmb-cart-dialog"
          aria-labelledby="fmb-cart-title"
          onClose={() => setCartOpen(false)}
          onCancel={(event) => {
            event.preventDefault();

            if (!submitting) {
              setCartOpen(false);
            }
          }}
          onClick={(event) => {
            if (
              event.target === event.currentTarget &&
              !submitting
            ) {
              setCartOpen(false);
            }
          }}
        >
          <aside className="fmb-cart-drawer">

            {/* CART HEADER */}

            <header className="fmb-cart-header">
              <div className="fmb-cart-header-icon">
                <ShoppingBag size={24} />
              </div>

              <div>
                <h3 id="fmb-cart-title">
                  Your Order
                </h3>

                <p>
                  {totalItems} selected items
                </p>
              </div>

              <button
                type="button"
                disabled={submitting}
                className="fmb-icon-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close order"
              >
                <X size={23} />
              </button>
            </header>

            {/* SUCCESS SCREEN */}

            {orderSuccess ? (
              <div className="fmb-success">
                <CheckCircle2 size={65} />

                <h3>Order Submitted!</h3>

                <p>
                  Thank you for ordering with FOODIE.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setOrderSuccess(false);
                    setCartOpen(false);
                  }}
                >
                  Continue Exploring
                </button>
              </div>
            ) : cart.length === 0 ? (

              /* EMPTY CART */

              <div className="fmb-empty">
                <ShoppingCart size={48} />

                <h3>Your order is empty</h3>

                <p>
                  Add your favourite dishes from our menu.
                </p>

                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                >
                  Explore Menu
                </button>
              </div>
            ) : (

              /* CART FORM */

              <form
                className="fmb-cart-form"
                onSubmit={handlePlaceOrder}
              >
                <div className="fmb-cart-scroll">

                  {/* SELECTED DISHES */}

                  <div className="fmb-cart-list-title">
                    <span>SELECTED DISHES</span>

                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleClearCart}
                    >
                      <RotateCcw size={13} />
                      Clear All
                    </button>
                  </div>

                  {cart.map((item) => (
                    <div
                      key={item.cartId}
                      className="fmb-cart-item"
                    >
                      <div className="fmb-cart-item-image">
                        {item.image || item.imageUrl ? (
                          <SafeImage
                            src={
                              item.image || item.imageUrl
                            }
                            alt={item.name}
                            className="fmb-food-image"
                          />
                        ) : (
                          <Utensils size={23} />
                        )}
                      </div>

                      <div className="fmb-cart-item-info">
                        <h4>{item.name}</h4>

                        <small>
                          {formatUSD(item.price)} each
                        </small>

                        <QuantityControl
                          item={item}
                          quantity={item.quantity}
                          onAdd={handleAddToCart}
                          onRemove={handleDecrease}
                          disabled={submitting}
                        />
                      </div>

                      <div className="fmb-cart-item-end">
                        <strong>
                          {formatUSD(
                            item.price * item.quantity
                          )}
                        </strong>

                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() =>
                            handleRemove(item.cartId)
                          }
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* CUSTOMER INFORMATION */}

                  <div className="fmb-order-fields">
                    <label htmlFor="fmb-table-number">
                      Table Number
                    </label>

                    <input
                      id="fmb-table-number"
                      type="text"
                      placeholder="Enter your table number"
                      value={tableNumber}
                      maxLength={20}
                      disabled={submitting}
                      onChange={(event) =>
                        setTableNumber(event.target.value)
                      }
                    />

                    <label htmlFor="fmb-instructions">
                      Special Instructions

                      <small>Optional</small>
                    </label>

                    <textarea
                      id="fmb-instructions"
                      placeholder="Less spicy, no onion, extra sauce..."
                      value={instructions}
                      maxLength={250}
                      disabled={submitting}
                      onChange={(event) =>
                        setInstructions(event.target.value)
                      }
                    />

                    <span className="fmb-character-count">
                      {instructions.length}/250
                    </span>
                  </div>
                </div>

                {/* ORDER SUMMARY */}

                <footer className="fmb-cart-footer">
                  <div className="fmb-summary-row">
                    <span>Total Items</span>

                    <strong>{totalItems}</strong>
                  </div>

                  <div className="fmb-summary-total">
                    <span>Subtotal</span>

                    <strong>
                      {formatUSD(subtotal)}
                    </strong>
                  </div>

                  <p className="fmb-tax-note">
                    <Info size={13} />

                    Taxes and applicable charges may be
                    calculated at checkout.
                  </p>

                  {/* ORDER ERROR */}

                  {orderError && (
                    <p
                      role="alert"
                      className="fmb-order-error"
                    >
                      {orderError}
                    </p>
                  )}

                  {/* DIRECT ORDER BUTTON */}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="fmb-place-order"
                  >
                    <ShoppingBag size={19} />

                    {submitting
                      ? 'Please wait...'
                      : 'Place Order'}

                    <ArrowRight size={18} />
                  </button>

                  {/* ADD TO 3D TABLE */}

                  {typeof onAddItem === 'function' && (
                    <button
                      type="button"
                      disabled={submitting}
                      className="fmb-add-to-table"
                      onClick={handleAddToTable}
                    >
                      <Utensils size={18} />

                      Add to My 3D Table
                    </button>
                  )}
                </footer>
              </form>
            )}
          </aside>
        </dialog>

        {/* TOAST NOTIFICATION */}

        <div
          className={`fmb-toast ${
            toast ? 'fmb-toast-visible' : ''
          }`}
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={20} />

          <span>{toast}</span>
        </div>
      </div>
    </section>
  );
}