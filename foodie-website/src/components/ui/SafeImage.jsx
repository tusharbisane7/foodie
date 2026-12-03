'use client';
import React, { useState, useEffect } from 'react';
import { FALLBACK_IMAGE } from '@/lib/format';

export default function SafeImage({ src, alt, className = '', style }) {
  const [imgSrc, setImgSrc] = useState(src);
  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => setImgSrc(FALLBACK_IMAGE)}
    />
  );
}
