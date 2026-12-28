/**
 * Tiny mutable bridge between the DOM control surface (hotspot, portal card,
 * magnetic cursor) and the single WebGL stage.
 *
 * The stage reads this object inside `useFrame`; DOM components write to it
 * directly. No React state, no re-renders per pointer frame.
 */
export const stageBus = {
  /** Normalised pointer position, -1..1, already damped by consumers. */
  pointerX: 0,
  pointerY: 0,
  /** 0..1 — dropper squeeze while the hotspot is held. */
  dispense: 0,
  /** Increments once per completed dispense; scenes latch on change. */
  dispensePulse: 0,
  /** 0..1 — frosted portal card focus, dollies the camera toward the object. */
  focus: 0,
  /** Coarse pointer or reduced motion reduces interaction amplitude. */
  calm: false,
  /** True while PortalTrack horizontal scroll is pinned on desktop. */
  portalActive: false,
  /** 0..1 — PortalTrack horizontal scroll progress across panels 01..06. */
  portalProgress: 0,
};

export function resetStageBus() {
  stageBus.pointerX = 0;
  stageBus.pointerY = 0;
  stageBus.dispense = 0;
  stageBus.focus = 0;
  stageBus.portalActive = false;
  stageBus.portalProgress = 0;
}

export function pulseDispense() {
  stageBus.dispensePulse += 1;
}
