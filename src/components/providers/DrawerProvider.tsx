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
import { usePathname } from 'next/navigation';
import { useScrollControl } from '@/components/Providers';
import { useStage } from './StageProvider';

type CloseDrawerOptions = { restoreFocus?: boolean };

type DrawerContextValue = {
  isOpen: boolean;
  openDrawer: (trigger?: HTMLElement | null) => void;
  closeDrawer: (opts?: CloseDrawerOptions) => void;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

const BACKGROUND_SELECTOR = '#siteHeader, #main, .footer, .a11y-fab, .float-wa';

function setBackgroundInert(inert: boolean) {
  document.querySelectorAll<HTMLElement>(BACKGROUND_SELECTOR).forEach((el) => {
    if (inert) {
      el.setAttribute('inert', '');
    } else {
      el.removeAttribute('inert');
    }
  });
}

export function DrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const restoreFocusRef = useRef(false);
  const pathname = usePathname();
  const previousPathnameRef = useRef(pathname);
  const scroll = useScrollControl();
  const { setDrawerOpen } = useStage();

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const openDrawer = useCallback((trigger?: HTMLElement | null) => {
    if (isOpenRef.current) return;

    const active = document.activeElement;
    triggerRef.current =
      trigger ?? (active instanceof HTMLElement && active !== document.body ? active : null);
    restoreFocusRef.current = true;
    isOpenRef.current = true;
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback((opts?: CloseDrawerOptions) => {
    restoreFocusRef.current = opts?.restoreFocus !== false;
    isOpenRef.current = false;
    setIsOpen(false);
  }, []);

  // Close the drawer if navigation happens outside its own links (e.g. browser back/forward).
  useEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;
    if (!isOpenRef.current) return;
    restoreFocusRef.current = false;
    isOpenRef.current = false;
    setIsOpen(false);
  }, [pathname]);

  // Scroll lock, Lenis stop/start, inert background, trigger focus restore.
  useEffect(() => {
    const body = document.body;

    if (isOpen) {
      body.classList.add('drawer-open');
      setBackgroundInert(true);
      scroll.stop();
      setDrawerOpen(true);
      return;
    }

    body.classList.remove('drawer-open');
    setBackgroundInert(false);
    scroll.start();
    setDrawerOpen(false);

    const shouldRestore = restoreFocusRef.current;
    const trigger = triggerRef.current;
    restoreFocusRef.current = false;
    triggerRef.current = null;

    if (!shouldRestore || !trigger || !document.contains(trigger)) return;

    const raf = requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(raf);
  }, [isOpen, scroll, setDrawerOpen]);

  // Safety cleanup if the provider ever unmounts while the drawer is open.
  useEffect(
    () => () => {
      document.body.classList.remove('drawer-open');
      document.documentElement.classList.remove('is-locked');
      setBackgroundInert(false);
      scroll.start();
      setDrawerOpen(false);
    },
    [scroll, setDrawerOpen],
  );

  const value = useMemo<DrawerContextValue>(
    () => ({ isOpen, openDrawer, closeDrawer }),
    [isOpen, openDrawer, closeDrawer],
  );

  return <DrawerContext.Provider value={value}>{children}</DrawerContext.Provider>;
}

export function useDrawer(): DrawerContextValue {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error('useDrawer must be used within DrawerProvider');
  return ctx;
}
