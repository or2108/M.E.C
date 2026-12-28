'use client';

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { PortalPhase, useStage } from './StageProvider';
import { useScrollControl } from '@/components/Providers';

type PortalOrigin = { x: number; y: number };

type PortalContextValue = {
  phase: PortalPhase;
  origin: PortalOrigin;
  portalTo: (href: string, origin?: PortalOrigin) => void;
};

const PortalContext = createContext<PortalContextValue | null>(null);

const COVER_MS = 460;
const REVEAL_MS = 560;
const HOLD_MS = 80;

function normalizeRoute(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export function PortalProvider({ children }: { children: ReactNode }) {
  const [phase, setPhaseState] = useState<PortalPhase>('idle');
  const [origin, setOriginState] = useState<PortalOrigin>({ x: 0.5, y: 0.5 });
  const { setPortalPhase } = useStage();
  const router = useRouter();
  const pathname = usePathname();
  const scroll = useScrollControl();
  const timers = useRef<number[]>([]);
  const phaseRef = useRef<PortalPhase>('idle');
  const lastPathRef = useRef<string>(normalizeRoute(pathname || '/'));

  const setPhase = useCallback(
    (next: PortalPhase) => {
      phaseRef.current = next;
      setPhaseState(next);
      setPortalPhase(next);
    },
    [setPortalPhase],
  );

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const forceIdle = useCallback(() => {
    clearTimers();
    setPhase('idle');
    document.body.classList.remove('portal-active');
    scroll.start();
  }, [clearTimers, scroll, setPhase]);

  useEffect(() => clearTimers, [clearTimers]);

  // Reset any active transition lock cleanly when the route completes changing,
  // so subpage-to-subpage navigation is never blocked by a stale phase.
  useEffect(() => {
    const current = normalizeRoute(pathname || '/');
    if (lastPathRef.current === current) return;
    lastPathRef.current = current;

    if (phaseRef.current === 'cover' || phaseRef.current === 'hold') {
      clearTimers();
      setPhase('reveal');
      timers.current.push(
        window.setTimeout(() => {
          forceIdle();
        }, REVEAL_MS),
      );
    } else if (phaseRef.current !== 'idle') {
      forceIdle();
    }
  }, [pathname, clearTimers, forceIdle, setPhase]);

  const portalTo = useCallback(
    (rawHref: string, nextOrigin?: PortalOrigin) => {
      const href = rawHref.startsWith('/') ? rawHref : `/${rawHref}`;
      const targetNorm = normalizeRoute(href);
      const currentNorm = normalizeRoute(window.location.pathname || '/');

      if (targetNorm === currentNorm) {
        forceIdle();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (phaseRef.current !== 'idle') {
        clearTimers();
      }

      const point = nextOrigin ?? {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      };
      setOriginState(point);

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        router.push(href);
        timers.current.push(
          window.setTimeout(() => {
            if (normalizeRoute(window.location.pathname) !== targetNorm) {
              window.location.assign(href);
            }
          }, 450),
        );
        return;
      }

      clearTimers();
      document.body.classList.add('portal-active');
      scroll.stop();
      setPhase('cover');

      timers.current.push(
        window.setTimeout(() => {
          setPhase('hold');
          router.push(href);
        }, COVER_MS),
      );

      // Fallback if client-side router.push stalls under static export.
      timers.current.push(
        window.setTimeout(() => {
          if (normalizeRoute(window.location.pathname) !== targetNorm) {
            window.location.assign(href);
          }
        }, COVER_MS + 450),
      );

      timers.current.push(
        window.setTimeout(() => setPhase('reveal'), COVER_MS + HOLD_MS),
      );

      timers.current.push(
        window.setTimeout(() => {
          forceIdle();
        }, COVER_MS + HOLD_MS + REVEAL_MS + 60),
      );

      // Hard watchdog so the portal overlay can never remain stuck.
      timers.current.push(
        window.setTimeout(() => {
          if (phaseRef.current !== 'idle') {
            forceIdle();
          }
        }, 1800),
      );
    },
    [clearTimers, forceIdle, router, scroll, setPhase],
  );

  const value = useMemo<PortalContextValue>(
    () => ({ phase, origin, portalTo }),
    [phase, origin, portalTo],
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used within PortalProvider');
  return ctx;
}
