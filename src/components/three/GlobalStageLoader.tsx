'use client';

/**
 * First-paint veil for the stage. Sits above the canvas, never blocks input,
 * and fades once the renderer has produced its first frame.
 */
export function GlobalStageLoader({ active }: { active: boolean }) {
  return (
    <div className={`stage-loader ${active ? 'is-active' : ''}`} aria-hidden="true">
      <span className="stage-loader__mark">
        <span className="stage-loader__ring" />
        <span className="stage-loader__dot" />
      </span>
      <span className="stage-loader__label">Shirley Cosmetic</span>
    </div>
  );
}
