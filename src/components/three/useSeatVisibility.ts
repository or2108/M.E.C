'use client';

import { RefObject, useEffect, useRef } from 'react';
import { clamp01, readSeat, SeatRect, smoothstep } from './stageMath';

export type SeatState = {
  rect: SeatRect | null;
  /** 0 outside the viewport, 1 when the seat is fully centred. */
  visible: number;
  /** 0 when the seat enters from the bottom, 1 when it leaves at the top. */
  progress: number;
  inView: boolean;
};

const INITIAL: SeatState = { rect: null, visible: 0, progress: 0, inView: false };

/**
 * Keeps an up-to-date measurement of a DOM seat without reading layout inside
 * `useFrame`. Scroll/resize are coalesced into one rAF pass.
 */
export function useSeatVisibility(
  ref: RefObject<HTMLElement>,
  padding = 0.12,
): RefObject<SeatState> {
  const state = useRef<SeatState>(INITIAL);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = readSeat(ref.current);
      if (!rect) {
        state.current = INITIAL;
        return;
      }

      const top = rect.cy - rect.height / 2;
      const bottom = rect.cy + rect.height / 2;
      const enter = smoothstep(rect.vh + padding * rect.vh, rect.vh * 0.55, bottom);
      const leave = smoothstep(-padding * rect.vh, rect.vh * 0.45, top);
      const visible = clamp01(enter * (1 - leave));
      const progress = clamp01(1 - rect.cy / (rect.vh + rect.height));

      state.current = {
        rect,
        visible,
        progress,
        inView: bottom > 0 && top < rect.vh,
      };
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (ref.current) observer?.observe(ref.current);
    if (document.fonts?.ready) document.fonts.ready.then(schedule).catch(() => {});

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
    };
  }, [ref, padding]);

  return state;
}
