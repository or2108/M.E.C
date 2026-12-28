'use client';

import { useCallback, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { pulseDispense, stageBus } from '@/components/three/stageBus';

/**
 * Hold-to-dispense control. It is a real button (keyboard + touch), sits above
 * the canvas pointer-events layer, and writes straight into the stage bus so
 * the dropper squeezes and a drop falls without React re-rendering.
 */
export function StageHotspot() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hold = useRef({ p: 0 });
  const tween = useRef<gsap.core.Tween | null>(null);
  const completed = useRef(false);

  const paint = useCallback(() => {
    stageBus.dispense = hold.current.p;
    buttonRef.current?.style.setProperty('--hold', hold.current.p.toFixed(3));
  }, []);

  const settle = useCallback(
    (to: number, duration: number) => {
      tween.current?.kill();
      tween.current = gsap.to(hold.current, {
        p: to,
        duration,
        ease: 'power2.out',
        onUpdate: paint,
      });
    },
    [paint],
  );

  const start = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Reduced motion: one short press still dispenses, without a long hold.
      pulseDispense();
      stageBus.dispense = 0.2;
      window.setTimeout(() => {
        stageBus.dispense = 0;
      }, 240);
      return;
    }

    completed.current = false;
    tween.current?.kill();
    tween.current = gsap.to(hold.current, {
      p: 1,
      duration: 1.05,
      ease: 'power1.inOut',
      onUpdate: paint,
      onComplete: () => {
        completed.current = true;
        pulseDispense();
        navigator.vibrate?.(18);
        settle(0, 0.55);
      },
    });
  }, [paint, settle]);

  const end = useCallback(() => {
    if (completed.current) return;
    settle(0, 0.35);
  }, [settle]);

  // Reset if the component unmounts mid-hold.
  useEffect(
    () => () => {
      tween.current?.kill();
      stageBus.dispense = 0;
    },
    [],
  );

  // Sleep through the dissected-formula chapter (no dropper to press), then
  // yield to the footer panel.
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const setDormant = (dormant: boolean) => {
      button.classList.toggle('is-dormant', dormant);
      button.tabIndex = dormant ? -1 : 0;
    };

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1200px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setDormant((p > 0.27 && p < 0.58) || p > 0.9);
        },
      });
      return () => trigger.kill();
    });

    mm.add('(max-width: 1199px)', () => {
      const hero = document.getElementById('hero');
      const trigger = ScrollTrigger.create({
        trigger: hero ?? document.documentElement,
        start: 'top top',
        end: hero ? 'bottom top' : 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => setDormant(self.progress > 0.55),
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      className="stage-hotspot"
      aria-label="החזיקו כדי להדגים טפטוף סרום"
      aria-describedby="stage-hotspot-note"
      data-cursor="hold"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture?.(event.pointerId);
        start();
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
      onKeyDown={(event) => {
        if (event.key !== ' ' && event.key !== 'Enter') return;
        event.preventDefault();
        if (!event.repeat) start();
      }}
      onKeyUp={(event) => {
        if (event.key !== ' ' && event.key !== 'Enter') return;
        event.preventDefault();
        end();
      }}
      onBlur={end}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span className="stage-hotspot__ring" aria-hidden="true">
        <span className="stage-hotspot__core" />
      </span>
      <span id="stage-hotspot-note" className="sr-only">
        לחיצה ארוכה מפעילה טיפת סרום אנימציונית. אפשר להשתמש במקש רווח או Enter.
      </span>
    </button>
  );
}
