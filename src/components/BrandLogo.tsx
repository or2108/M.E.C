'use client';

/**
 * BrandLogo — "Shirley Cosmetic · קוסמטיקה וטיפוח"
 *
 * Pure inline-SVG emblem + live webfont typography on a #FFFFFF surface.
 * No raster assets, no external logo URLs — infinitely scalable.
 *
 * Emblem (two-tiered symmetrical lotus & open water ripples):
 *  1. Outer lotus crown — 7 pointed petals in logo teal (#17A2A8) with a
 *     subtle aqua gradient depth, a central upright petal flanked by three
 *     graduated angled petals on each side.
 *  2. Inner lotus heart — 5 smaller frosted ice-aqua petals (#D9F0F2) with a
 *     crisp #17A2A8 hairline, nested at the base of the outer crown.
 *  3. Two smooth, tapered open water-ripple crescents (#4EC3C8) beneath the
 *     lotus — wider in front, tapering to points at the sides.
 *
 * Typography:
 *  - "Shirley Cosmetic" → Great Vibes calligraphic script (#1C1917)
 *  - "קוסמטיקה וטיפוח"  → Heebo medium, letter-spaced (#17A2A8)
 */

import { useId } from 'react';
import {
  COLORS,
  INNER_PETALS,
  LOTUS_BASE,
  MARK_VIEWBOX,
  OUTER_PETALS,
  PETAL_PATH,
  RIPPLE_INNER,
  RIPPLE_OUTER,
} from '@/components/brandMarkGeometry';

export type BrandLogoVariant = 'compact' | 'full';
/** Retained for API compatibility — every surface is now pure white, so both tones render identically. */
export type BrandLogoTone = 'light' | 'dark';

export interface BrandLogoProps {
  /** compact = horizontal lockup for the Header & Drawer · full = stacked emblem for the Footer */
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  className?: string;
}

function LotusMark({ uid }: { uid: string }) {
  const outerId = `${uid}-outer`;
  const rippleId = `${uid}-ripple`;

  return (
    <svg
      className="brandlogo__mark"
      viewBox={`${MARK_VIEWBOX.x} ${MARK_VIEWBOX.y} ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={outerId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.aqua} />
          <stop offset="55%" stopColor={COLORS.teal} />
          <stop offset="100%" stopColor={COLORS.teal} />
        </linearGradient>
        <linearGradient id={rippleId} x1="20" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={COLORS.aqua} stopOpacity="0.25" />
          <stop offset="50%" stopColor={COLORS.aqua} stopOpacity="1" />
          <stop offset="100%" stopColor={COLORS.aqua} stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Outer lotus crown — 7 pointed petals */}
      {OUTER_PETALS.map((petal, i) => (
        <path
          key={`o-${i}`}
          d={PETAL_PATH}
          transform={`translate(${LOTUS_BASE.x} ${LOTUS_BASE.y}) rotate(${petal.angle}) scale(${petal.scale})`}
          fill={`url(#${outerId})`}
        />
      ))}

      {/* Inner lotus heart — 5 frosted petals with crisp teal hairline */}
      {INNER_PETALS.map((petal, i) => (
        <path
          key={`i-${i}`}
          d={PETAL_PATH}
          transform={`translate(${LOTUS_BASE.x} ${LOTUS_BASE.y}) rotate(${petal.angle}) scale(${petal.scale})`}
          fill={COLORS.mist}
          stroke={COLORS.teal}
          strokeWidth={1.35 / petal.scale}
          strokeLinejoin="round"
        />
      ))}

      {/* Open concentric water ripples */}
      <path d={RIPPLE_INNER} fill={`url(#${rippleId})`} />
      <path d={RIPPLE_OUTER} fill={`url(#${rippleId})`} opacity={0.55} />
    </svg>
  );
}

export function BrandLogo({ variant = 'compact', className }: BrandLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const classes = ['brandlogo', `brandlogo--${variant}`, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <LotusMark uid={uid} />
      <span className="brandlogo__text">
        <span className="brandlogo__name" dir="ltr">
          Shirley Cosmetic
        </span>
        <span className="brandlogo__tagline">קוסמטיקה וטיפוח</span>
      </span>
    </span>
  );
}

export default BrandLogo;
