'use client';

import { useLayoutEffect, useRef } from 'react';
import { BrandLogo } from '@/components/BrandLogo';
import { usePortal } from '@/components/providers/PortalProvider';
import { gsap } from '@/lib/gsap';

/**
 * Iris portal: a white cover blooms from the clicked card (520ms), the route
 * changes underneath, then the cover contracts to reveal the new page (620ms).
 */
export function PortalOverlay() {
  const { phase, origin } = usePortal();
  const rootRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const iris = irisRef.current;
    const root = rootRef.current;
    if (!iris || !root) return;

    const px = `${origin.x}px`;
    const py = `${origin.y}px`;
    // A fixed pixel radius (not vmax) so GSAP can interpolate the iris reliably.
    const radius = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) * 1.2);
    root.style.setProperty('--portal-x', px);
    root.style.setProperty('--portal-y', py);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.killTweensOf(iris);

    if (phase === 'cover') {
      gsap.fromTo(
        iris,
        { clipPath: `circle(0px at ${px} ${py})` },
        { clipPath: `circle(${radius}px at ${px} ${py})`, duration: 0.52, ease: 'power4.inOut' },
      );
    } else if (phase === 'hold') {
      gsap.set(iris, { clipPath: `circle(${radius}px at ${px} ${py})` });
    } else if (phase === 'reveal') {
      gsap.to(iris, {
        clipPath: `circle(0px at ${px} ${py})`,
        duration: 0.62,
        ease: 'power4.inOut',
        delay: 0.02,
      });
    } else {
      gsap.set(iris, { clipPath: `circle(0px at ${px} ${py})` });
    }
  }, [phase, origin]);

  const active = phase !== 'idle';

  return (
    <div
      ref={rootRef}
      className={`portal ${active ? 'is-active' : ''}`}
      aria-hidden="true"
      data-phase={phase}
    >
      <div ref={irisRef} className="portal__iris">
        <div className="portal__inner">
          <span className="portal__brand">
            <BrandLogo variant="compact" />
          </span>
          <span className="portal__caption">
            <span className="portal__rule" />
            מעבר מהיר
            <span className="portal__rule" />
          </span>
          <span className="portal__word">SHIRLEY</span>
        </div>
      </div>
    </div>
  );
}
