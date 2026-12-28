'use client';

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  detectQuality,
  nextTier,
  QualityTier,
} from '@/components/three/quality';

type QualityContextValue = {
  tier: QualityTier;
  reducedMotion: boolean;
  hasWebGL2: boolean;
  ready: boolean;
  downgrade: () => void;
};

const INITIAL: QualityContextValue = {
  tier: 'high',
  reducedMotion: false,
  hasWebGL2: true,
  ready: false,
  downgrade: () => {},
};

const QualityContext = createContext<QualityContextValue | null>(null);

export function QualityProvider({ children }: { children: ReactNode }) {
  const [quality, setQuality] = useState<Omit<QualityContextValue, 'downgrade'>>(INITIAL);

  const downgrade = useCallback(() => {
    setQuality((current) => {
      if (current.tier === 'low') return current;
      return { ...current, tier: nextTier(current.tier) };
    });
  }, []);

  useEffect(() => {
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setQuality((current) => ({
        ...current,
        ...detectQuality(),
        ready: true,
      }));
    };

    sync();
    reduceQuery.addEventListener('change', sync);
    return () => reduceQuery.removeEventListener('change', sync);
  }, []);

  const value = useMemo<QualityContextValue>(
    () => ({ ...quality, downgrade }),
    [quality, downgrade],
  );

  return <QualityContext.Provider value={value}>{children}</QualityContext.Provider>;
}

export function useQuality(): QualityContextValue {
  const ctx = useContext(QualityContext);
  if (!ctx) throw new Error('useQuality must be used within QualityProvider');
  return ctx;
}
