'use client';

import {
  KeyboardEvent,
  PointerEvent,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Canvas } from '@react-three/fiber';
import { RotateCcw } from 'lucide-react';
import { useQuality } from '@/components/providers/QualityProvider';
import { getQualityConfig } from '@/components/three/quality';
import { StudioEnvironment } from '@/components/three/StudioEnvironment';
import { SeatControlState, StageSeat } from '@/components/three/StageSeat';
import type { VesselVariant } from '@/components/three/serumBottle';

type ViewerZoneProps = {
  variant: VesselVariant;
  productName: string;
  brand: string;
  volume: string;
  className?: string;
};

export function ViewerZone({
  variant,
  productName,
  brand,
  volume,
  className = '',
}: ViewerZoneProps) {
  const { tier, reducedMotion, hasWebGL2 } = useQuality();
  const quality = getQualityConfig(tier);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const controlRef = useRef<SeatControlState>({
    targetRotY: 0.35,
    targetRotX: 0.06,
    velocityY: 0,
    isDragging: false,
    resetToken: 0,
  });

  const dragStartRef = useRef<{ x: number; y: number; lastX: number; time: number }>({
    x: 0,
    y: 0,
    lastX: 0,
    time: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleReset = useCallback(() => {
    controlRef.current.resetToken += 1;
    setAngle(0);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    controlRef.current.isDragging = true;
    controlRef.current.velocityY = 0;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      lastX: e.clientX,
      time: performance.now(),
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!controlRef.current.isDragging) return;
    const dx = e.clientX - dragStartRef.current.lastX;
    const dy = e.clientY - dragStartRef.current.y;
    const now = performance.now();
    const dt = Math.max(8, now - dragStartRef.current.time);

    controlRef.current.targetRotY += dx * 0.012;
    controlRef.current.targetRotX = Math.max(-0.32, Math.min(0.42, 0.06 + dy * 0.002));
    controlRef.current.velocityY = (dx * 0.012) / (dt / 16.67);

    dragStartRef.current.lastX = e.clientX;
    dragStartRef.current.time = now;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!controlRef.current.isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    controlRef.current.isDragging = false;
    setIsDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      controlRef.current.velocityY = 0;
      controlRef.current.targetRotY -= Math.PI / 12;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      controlRef.current.velocityY = 0;
      controlRef.current.targetRotY += Math.PI / 12;
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleReset();
    }
  };

  const canRender3D = hasWebGL2 && tier !== 'low' && !contextLost;

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-3xl border border-[#17A2A8]/20 bg-gradient-to-b from-[#F0F9FA]/80 to-white overflow-hidden select-none ${className}`}
      dir="rtl"
    >
      <div
        role="application"
        tabIndex={0}
        aria-label={`תצוגת 360 מעלות של ${productName}. השתמשו בחצים שמאלה וימינה לסיבוב או במקש Home לאיפוס.`}
        onPointerDown={canRender3D ? handlePointerDown : undefined}
        onPointerMove={canRender3D ? handlePointerMove : undefined}
        onPointerUp={canRender3D ? endDrag : undefined}
        onPointerCancel={canRender3D ? endDrag : undefined}
        onDoubleClick={canRender3D ? handleReset : undefined}
        onKeyDown={canRender3D ? handleKeyDown : undefined}
        className={`relative h-[360px] sm:h-[420px] w-full outline-none focus-visible:ring-2 focus-visible:ring-[#17A2A8] ${
          canRender3D ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
        }`}
        style={{ touchAction: 'pan-y' }}
      >
        {canRender3D ? (
          <Canvas
            frameloop={inView ? 'always' : 'never'}
            gl={{
              alpha: true,
              antialias: quality.antialias,
              powerPreference: 'high-performance',
              stencil: false,
            }}
            dpr={[1, quality.dprCeiling]}
            camera={{ position: [0, 0, 4.6], fov: 36, near: 0.1, far: 30 }}
            onCreated={({ gl }) => {
              const dom = gl.domElement;
              const onLost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              dom.addEventListener('webglcontextlost', onLost);
              dom.addEventListener('webglcontextrestored', onRestored);
            }}
            style={{ background: 'transparent' }}
          >
            <ambientLight intensity={0.78} color="#FFFFFF" />
            <directionalLight position={[4.5, 6, 5]} intensity={1.9} color="#FFFFFF" />
            <directionalLight position={[-5, 3, -3.5]} intensity={1.6} color="#8FE3E7" />
            <directionalLight position={[0, -3, 4]} intensity={0.45} color="#4EC3C8" />
            <Suspense fallback={null}>
              <StudioEnvironment quality={quality} />
              <StageSeat
                variant={variant}
                quality={quality}
                productName={productName}
                volume={volume}
                reducedMotion={reducedMotion}
                controlRef={controlRef}
                onAngleChange={setAngle}
              />
            </Suspense>
          </Canvas>
        ) : (
          <div className="product-specimen h-full border-0 bg-transparent">
            <span className="product-specimen__mark" aria-hidden="true">✦</span>
            <span className="product-specimen__brand">{brand}</span>
            <span className="product-specimen__initial" aria-hidden="true">{productName.charAt(0)}</span>
            <span className="product-specimen__rule" aria-hidden="true"></span>
            <span className="product-specimen__vol">{volume}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-[#17A2A8]/15 bg-white/80 backdrop-blur-sm text-xs text-slate">
        <span>{canRender3D ? 'גררו לסיבוב 360° · לחיצה כפולה לאיפוס' : 'תצוגת מוצר קלינית'}</span>
        <div className="flex items-center gap-3">
          {canRender3D && (
            <>
              <span aria-live="polite" className="font-medium text-charcoal tabular-nums" dir="ltr">
                {angle}°
              </span>
              <button
                type="button"
                onClick={handleReset}
                aria-label="איפוס זווית התצוגה"
                className="inline-flex items-center gap-1 rounded-full border border-[#17A2A8]/30 px-2.5 py-1 text-[11px] font-medium text-charcoal hover:bg-[#F0F9FA] hover:border-[#17A2A8] transition-colors"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>איפוס</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
