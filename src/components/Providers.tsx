'use client';

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export type ScrollControl = {
  stop: () => void;
  start: () => void;
  scrollToTop: (immediate?: boolean) => void;
};

const ScrollControlContext = createContext<ScrollControl | null>(null);

export function useScrollControl(): ScrollControl {
  const ctx = useContext(ScrollControlContext);
  if (!ctx) throw new Error('useScrollControl must be used within Providers');
  return ctx;
}

function splitHeadingLines(el: HTMLElement) {
  if (el.querySelector('.mec-line-mask')) return;

  // Prefer explicit block-level children (e.g. <span class="block">); otherwise
  // split on <br> so inline markup (<em>, <strong>) stays intact within a line.
  const blockChildren = Array.from(el.children).filter(
    (child) => child.tagName !== 'BR',
  ) as HTMLElement[];

  const rawLines = blockChildren.length > 1
    ? blockChildren.map((child) => child.outerHTML)
    : el.innerHTML.split(/<br\s*\/?>/i);

  const lines = rawLines.map((line) => line.trim()).filter(Boolean);
  if (lines.length <= 1) return;

  el.innerHTML = lines
    .map((line) => `<span class="mec-line-mask"><span class="mec-line">${line}</span></span>`)
    .join('');
}

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('js');
    const timer = setTimeout(() => {
      if (!html.classList.contains('js-ready')) {
        html.classList.remove('js');
      }
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      // Weighted, deliberate glide — heavy enough to feel luxurious, not floaty.
      duration: 1.05,
      easing: (t: number) => 1 - Math.pow(1 - t, 3.5),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  const scrollToTop = useCallback((immediate = true) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const stop = useCallback(() => {
    if (lenisRef.current) {
      // Lenis adds `lenis-stopped` to <html> (overflow: clip), locking scroll without
      // resetting scroll position. Do not put overflow:hidden on <body>: it resets scrollY.
      lenisRef.current.stop();
    } else {
      document.documentElement.classList.add('is-locked');
    }
  }, []);

  const start = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
    } else {
      document.documentElement.classList.remove('is-locked');
    }
  }, []);

  const scrollControl = useMemo<ScrollControl>(
    () => ({ stop, start, scrollToTop }),
    [stop, start, scrollToTop],
  );

  useEffect(() => {
    scrollToTop(true);
  }, [pathname, scrollToTop]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('main h1, main h2').forEach((el) => {
        if (el.closest('.no-split')) return;
        splitHeadingLines(el);
        const lines = el.querySelectorAll<HTMLElement>('.mec-line');
        if (!lines.length) return;

        gsap.from(lines, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.1,
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Editorial reveals — always gsap.from() so content is never hidden by a CSS default.
      const groups: Array<{ sel: string; trigger: string }> = [
        { sel: '.treatment-row', trigger: '.treatment-rows' },
        { sel: '.product-card', trigger: '.product-grid' },
        { sel: '.value-card', trigger: '.value-grid' },
        { sel: '.protocol-step', trigger: '.protocol-steps' },
      ];

      groups.forEach(({ sel, trigger }) => {
        const items = gsap.utils.toArray<HTMLElement>(sel);
        if (!items.length) return;

        gsap.from(items, {
          y: 48,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: {
            trigger: gsap.utils.toArray<HTMLElement>(trigger)[0] || items[0],
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Scroll-driven background surface — crisp white → luminous aqua-teal → crisp white.
      const root = document.documentElement;
      const stages: Array<{ p: number; c: string }> = [
        { p: 0.00, c: '#F8FAFA' },
        { p: 0.20, c: '#F8FAFA' },
        { p: 0.45, c: '#D8EEF3' },
        { p: 0.80, c: '#D8EEF3' },
        { p: 1.00, c: '#F8FAFA' },
      ];
      function hexToRgb(hex: string) {
        const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return m ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) } : { r: 0, g: 0, b: 0 };
      }
      function lerpColor(a: string, b: string, t: number): string {
        const ca = hexToRgb(a), cb = hexToRgb(b);
        const r = Math.round(ca.r + (cb.r - ca.r) * t);
        const g = Math.round(ca.g + (cb.g - ca.g) * t);
        const bl = Math.round(ca.b + (cb.b - ca.b) * t);
        return `rgb(${r},${g},${bl})`;
      }
      const bgProgress = { v: 0 };
      gsap.to(bgProgress, {
        v: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
        onUpdate: () => {
          const t = bgProgress.v;
          let color = stages[0].c;
          for (let i = 0; i < stages.length - 1; i += 1) {
            if (t >= stages[i].p && t <= stages[i + 1].p) {
              const seg = (t - stages[i].p) / Math.max(stages[i + 1].p - stages[i].p, 0.001);
              color = lerpColor(stages[i].c, stages[i + 1].c, seg);
              break;
            }
          }
          root.style.setProperty('--bg-surface', color);
        },
      });
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [pathname]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      // Primary CTAs: weighted magnetic pull, capped at 6px, tonal fill on hover.
      const btns = gsap.utils.toArray<HTMLElement>('.btn--primary, .btn--wa, .btn--lg');
      const cleanupFns: Array<() => void> = [];

      btns.forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

        const onEnter = () => {
          yTo(-4);
        };

        const onMove = (event: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          let x = (event.clientX - (rect.left + rect.width / 2)) * 0.25;
          let y = (event.clientY - (rect.top + rect.height / 2)) * 0.25;
          x = Math.max(-6, Math.min(6, x));
          y = Math.max(-6, Math.min(6, y));
          xTo(x);
          yTo(y - 4);
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);

        cleanupFns.push(() => {
          el.removeEventListener('mouseenter', onEnter);
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });

      return () => cleanupFns.forEach((fn) => fn());
    });

    return () => mm.revert();
  }, [pathname]);

  useEffect(() => {
    let lastWidth = window.innerWidth;
    let timer = 0;

    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(timer);
    };
  }, []);

  return <ScrollControlContext.Provider value={scrollControl}>{children}</ScrollControlContext.Provider>;
}
