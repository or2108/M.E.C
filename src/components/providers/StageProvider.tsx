'use client';

import {
  createContext,
  MutableRefObject,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
} from 'react';

export type PortalPhase = 'idle' | 'cover' | 'hold' | 'reveal';

export type StageRuntime = {
  drawerOpen: boolean;
  portalPhase: PortalPhase;
};

type StageContextValue = {
  runtime: MutableRefObject<StageRuntime>;
  setDrawerOpen: (open: boolean) => void;
  setPortalPhase: (phase: PortalPhase) => void;
};

const StageContext = createContext<StageContextValue | null>(null);

export function StageProvider({ children }: { children: ReactNode }) {
  const runtime = useRef<StageRuntime>({ drawerOpen: false, portalPhase: 'idle' });

  const setDrawerOpen = useCallback((open: boolean) => {
    runtime.current.drawerOpen = open;
  }, []);

  const setPortalPhase = useCallback((phase: PortalPhase) => {
    runtime.current.portalPhase = phase;
  }, []);

  const value = useMemo<StageContextValue>(
    () => ({ runtime, setDrawerOpen, setPortalPhase }),
    [setDrawerOpen, setPortalPhase],
  );

  return <StageContext.Provider value={value}>{children}</StageContext.Provider>;
}

export function useStage(): StageContextValue {
  const ctx = useContext(StageContext);
  if (!ctx) throw new Error('useStage must be used within StageProvider');
  return ctx;
}
