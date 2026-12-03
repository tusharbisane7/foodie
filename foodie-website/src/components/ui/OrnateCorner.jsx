'use client';
import React from 'react';

export default function OrnateCorner({ position = 'tl', color = '#C8102E', size = 30 }) {
  const posMap = {
    tl: 'top-3 left-3 rotate-0',
    tr: 'top-3 right-3 rotate-90',
    br: 'bottom-3 right-3 rotate-180',
    bl: 'bottom-3 left-3 -rotate-90',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      className={`pointer-events-none absolute ${posMap[position]}`}
      aria-hidden="true"
    >
      <path d="M2 42V2H42" stroke={color} strokeWidth="2.2" strokeLinecap="square" />
      <path d="M8 34V8H34" stroke={color} strokeWidth="1.2" strokeLinecap="square" opacity="0.85" />
      <path d="M14 24V14H24V19H19" stroke={color} strokeWidth="1.2" strokeLinecap="square" opacity="0.9" />
      <rect x="2" y="2" width="5" height="5" fill={color} opacity="0.45" />
    </svg>
  );
}
