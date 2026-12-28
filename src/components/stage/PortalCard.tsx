'use client';

import { ReactNode, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { stageBus } from '@/components/three/stageBus';

/**
 * Frosted glass plate that literally refracts the live bottle behind it.
 * Hover/focus pulls the stage camera closer so the card feels connected.
 */
export function PortalCard({
  children,
  className = '',
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const focus = () => {
    gsap.to(stageBus, { focus: 1, duration: 0.7, ease: 'power3.out', overwrite: true });
  };
  const blur = () => {
    gsap.to(stageBus, { focus: 0, duration: 0.9, ease: 'power3.out', overwrite: true });
  };

  return (
    <div
      ref={ref}
      className={`portal-card ${className}`.trim()}
      data-cursor="focus"
      onPointerEnter={focus}
      onPointerLeave={blur}
      onFocus={focus}
      onBlur={blur}
      role={label ? 'group' : undefined}
      aria-label={label}
    >
      <span className="portal-card__sheen" aria-hidden="true" />
      <span className="portal-card__grid" aria-hidden="true" />
      {children}
    </div>
  );
}
