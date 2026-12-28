'use client';

import { Environment, Lightformer } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { QualityConfig } from './quality';

/**
 * Scroll-driven rim-light intensity. HomeScene drives this from scroll
 * progress to sweep the studio rim-light across the bottle as it moves
 * between side lanes.
 */
export const rimLightIntensity = { current: 2.1 };
let rimLightEl: { intensity: number } | null = null;

/**
 * Procedural white studio. No HDR downloads: six soft area lights build a
 * clean beauty-campaign environment that keeps silver caps metallic and the
 * frosted glass legible on pure white.
 */
export function StudioEnvironment({ quality }: { quality: QualityConfig }) {
  if (!quality.environmentResolution) return null;

  // Apply scroll-driven rim-light intensity every frame.
  useFrame(() => {
    if (rimLightEl) {
      rimLightEl.intensity = rimLightIntensity.current;
    }
  });

  return (
    <Environment resolution={quality.environmentResolution} frames={1}>
      {/* Big overhead softbox. */}
      <Lightformer
        form="rect"
        intensity={3.2}
        position={[0, 5, 1.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[9, 6, 1]}
        color="#FFFFFF"
      />
      {/* Tall window strip, camera-left. */}
      <Lightformer
        form="rect"
        intensity={1.65}
        position={[-5, 1.5, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[3.4, 7, 1]}
        color="#F4FCFC"
      />
      {/* Narrow rim strip, camera-right — scroll-driven intensity sweep. */}
      <Lightformer
        ref={(el) => {
          rimLightEl = (el as any)?.light ?? null;
        }}
        form="rect"
        intensity={2.1}
        position={[5.2, 1.2, 1]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[1.8, 6, 1]}
        color="#FFFFFF"
      />
      {/* Aqua-tinted kicker behind the object. */}
      <Lightformer
        form="rect"
        intensity={0.85}
        position={[0, 1, -4.5]}
        scale={[7, 5, 1]}
        color="#D9F0F2"
      />
      {/* Gentle floor bounce. */}
      <Lightformer
        form="rect"
        intensity={0.55}
        position={[0, -3.4, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[7, 4, 1]}
        color="#F0F9FA"
      />
    </Environment>
  );
}
