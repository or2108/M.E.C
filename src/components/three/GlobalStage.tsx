'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import type { RootState } from '@react-three/fiber';
import { usePathname } from 'next/navigation';
import { useQuality } from '@/components/providers/QualityProvider';
import { getQualityConfig } from './quality';
import { StudioEnvironment } from './StudioEnvironment';
import { StageRouter } from './StageRouter';
import { GlobalStageLoader } from './GlobalStageLoader';
import { StageFallback } from './StageFallback';
import { FormulaDiagramFallback } from './StageFallback';

export function GlobalStage() {
  const { tier, reducedMotion, hasWebGL2 } = useQuality();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const quality = getQualityConfig(tier);
  const showStage = hasWebGL2 && tier !== 'low' && !contextLost;
  const isHome = pathname === '/';

  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const handleCreated = useCallback(({ gl }: RootState) => {
    const dom = gl.domElement;
    dom.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      setContextLost(true);
    });
    dom.addEventListener('webglcontextrestored', () => {
      setContextLost(false);
    });
    requestAnimationFrame(() => setReady(true));
  }, []);

  if (!showStage) {
    return null;
  }

  return (
    <div className={`stage stage--global ${isHome ? 'stage--home' : 'stage--route'}`} aria-hidden="true">
      <Canvas
        frameloop={pageVisible ? 'always' : 'never'}
        gl={{
          alpha: true,
          antialias: quality.antialias,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        dpr={[1, quality.dprCeiling]}
        camera={{ position: [0, 0, 5], fov: 38, near: 0.1, far: 40 }}
        onCreated={handleCreated}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.72} color="#FFFFFF" />
        <directionalLight position={[4.5, 6, 5]} intensity={1.9} color="#FFFFFF" />
        <directionalLight position={[-5.5, 3, -3.5]} intensity={1.7} color="#8FE3E7" />
        <directionalLight position={[-5, 2, 3]} intensity={0.5} color="#EAF7F8" />
        <directionalLight position={[0, -3, 4]} intensity={0.4} color="#4EC3C8" />

        <Suspense fallback={null}>
          <StudioEnvironment quality={quality} />
          <StageRouter quality={quality} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>

      {isHome && <GlobalStageLoader active={!ready} />}
    </div>
  );
}