'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { QualityConfig } from './quality';
import { useVesselAssets } from './serumBottle';
import { rimLightIntensity } from './StudioEnvironment';
import { clamp01, damp } from './stageMath';
import { OneDrop } from './OneDrop';

/**
 * Soft contact shadow + a cool aqua caustic pool under the vessel. On a pure
 * white page the glow is what makes the frosted glass read as grounded.
 */
function GroundedGlow() {
  const texture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(28, 25, 23, 0.36)');
    g.addColorStop(0.4, 'rgba(60, 96, 102, 0.16)');
    g.addColorStop(0.7, 'rgba(23, 162, 168, 0.08)');
    g.addColorStop(1, 'rgba(23, 162, 168, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  if (!texture) return null;

  return (
    <group position={[0, -1.52, 0]} renderOrder={-1}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 0.78, 1]}>
        <planeGeometry args={[2.4, 1.4]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.6}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} scale={[2.3, 1.25, 1]}>
        <planeGeometry args={[2.4, 1.4]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.34}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

type LaneTarget = {
  laneX: number;
  opacity: number;
  rotY: number;
  rotZ: number;
  scale: number;
};

/**
 * Computes the bottle's target lane and opacity directly from the live DOM
 * sections so the vessel NEVER crosses over text or full-width sections.
 *
 * Desktop (>= 1200px):
 *  - #hero & #portal-track -> LEFT open stage (x = -1.95), text is on RIGHT
 *  - #manifesto            -> RIGHT open stage (x = +1.95), text is on LEFT
 *  - #biz-gallery          -> hidden (opacity = 0)
 *  - #protocol             -> LEFT open stage (x = -1.95), text is on RIGHT
 *  - #products & below     -> hidden (opacity = 0) so full-width sections stay clear
 *
 * Compact (< 1200px):
 *  - Small hero-top companion only, centered between header and headline.
 *  - Fades to opacity 0 as soon as the user scrolls past the top of the hero.
 */
function computeSectionTarget(compact: boolean): LaneTarget {
  const vh = window.innerHeight || 900;
  const scrollY = window.scrollY || 0;

  if (compact) {
    const opacity = 1 - clamp01((scrollY - 40) / 170);
    return {
      laneX: 0,
      opacity,
      rotY: scrollY * 0.004,
      rotZ: -0.03,
      scale: 0.31,
    };
  }

  // If the pinned horizontal business gallery is active, hide immediately.
  if (document.documentElement.classList.contains('is-biz-aqua')) {
    return { laneX: 2.15, opacity: 0, rotY: Math.PI, rotZ: 0, scale: 0.82 };
  }

  const midY = vh * 0.5;
  const manifesto = document.getElementById('manifesto');
  const protocol = document.getElementById('protocol');
  const products = document.getElementById('products');

  // Fade out once #products reaches the lower viewport so all full-width
  // sections below (Products, Showcase, Reviews, Visit, CTA, Footer) are clear.
  if (products) {
    const pRect = products.getBoundingClientRect();
    if (pRect.top < vh * 0.9) {
      const fade = clamp01((pRect.top - vh * 0.45) / (vh * 0.45));
      return {
        laneX: -2.2,
        opacity: fade,
        rotY: (scrollY / 900) * 0.85,
        rotZ: -0.04,
        scale: 0.82,
      };
    }
  }

  // Protocol section — text RIGHT, bottle LEFT.
  if (protocol) {
    const prRect = protocol.getBoundingClientRect();
    if (prRect.top < vh * 0.72) {
      const fadeIn = clamp01((vh * 0.72 - prRect.top) / (vh * 0.25));
      return {
        laneX: -2.2,
        opacity: fadeIn,
        rotY: (scrollY / 900) * 0.85,
        rotZ: -0.04,
        scale: 0.82,
      };
    }
  }

  // Manifesto section — text LEFT (.text-left), bottle RIGHT.
  if (manifesto) {
    const mRect = manifesto.getBoundingClientRect();
    // Transition zone just before manifesto: fade out cleanly instead of crossing center
    if (mRect.top < vh * 0.95 && mRect.bottom > vh * 0.1) {
      const enterFade = clamp01((vh * 0.65 - mRect.top) / (vh * 0.22));
      const exitFade = clamp01((mRect.bottom - vh * 0.15) / (vh * 0.22));
      const inManifesto = mRect.top <= vh * 0.68;
      if (!inManifesto) {
        // Still approaching manifesto (over Marquee): fade out on the left side
        const preFade = clamp01((mRect.top - vh * 0.72) / (vh * 0.23));
        return {
          laneX: -2.2,
          opacity: preFade,
          rotY: (scrollY / 900) * 0.85,
          rotZ: -0.04,
          scale: 0.82,
        };
      }
      return {
        laneX: 2.15,
        opacity: Math.min(enterFade, exitFade),
        rotY: (scrollY / 900) * 0.85,
        rotZ: 0.04,
        scale: 0.84,
      };
    }
    // Between manifesto and protocol (BizGallery) -> stay hidden
    if (mRect.bottom <= vh * 0.1) {
      return { laneX: -2.2, opacity: 0, rotY: 0, rotZ: -0.04, scale: 0.82 };
    }
  }

  // Default: Hero & PortalTrack — text RIGHT, bottle LEFT.
  const heroProgress = clamp01(scrollY / Math.max(1, midY * 2));
  return {
    laneX: -2.2,
    opacity: 1,
    rotY: heroProgress * 0.9,
    rotZ: -0.04,
    scale: 0.82,
  };
}

export function HomeScene({
  quality,
  reducedMotion,
}: {
  quality: QualityConfig;
  reducedMotion: boolean;
}) {
  const rig = useRef<THREE.Group>(null);
  const currentOpacity = useRef(1);
  const lastLaneSign = useRef<number>(-1);
  const { camera } = useThree();
  const { parts } = useVesselAssets('bottle', quality, {
    productName: 'HYALURONIC SERUM',
    volume: '30 ML · HYDRATION',
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--stage-route-o', '1');
    return () => {
      root.style.removeProperty('--stage-explode-o');
      root.style.removeProperty('--stage-formula-o');
      root.style.removeProperty('--stage-hero-o');
      root.style.removeProperty('--stage-route-o');
    };
  }, []);

  useFrame((state, delta) => {
    const group = rig.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const compact = state.size.width < 1200;
    const target = computeSectionTarget(compact);

    // Smooth opacity on the stage container CSS variable
    currentOpacity.current = damp(currentOpacity.current, target.opacity, 9, dt);
    const op = currentOpacity.current;
    document.documentElement.style.setProperty('--stage-route-o', op.toFixed(3));
    document.documentElement.style.setProperty('--stage-hero-o', op.toFixed(3));
    document.documentElement.style.setProperty('--stage-explode-o', '0');
    document.documentElement.style.setProperty('--stage-formula-o', '0');

    // If fully faded out, hide mesh and snap X to the upcoming lane so it
    // never sweeps across the middle of the viewport over text.
    const nextSign = target.laneX < 0 ? -1 : target.laneX > 0 ? 1 : 0;
    if (op < 0.02) {
      group.visible = false;
      group.position.x = target.laneX;
      lastLaneSign.current = nextSign;
      return;
    }

    // If lane switched while nearly invisible, snap immediately instead of crossing center
    if (nextSign !== lastLaneSign.current && op < 0.25) {
      group.position.x = target.laneX;
      lastLaneSign.current = nextSign;
    }

    group.visible = true;

    const persp = camera as THREE.PerspectiveCamera;
    const targetCamZ = compact ? 5.4 : 6.2;
    persp.fov = damp(persp.fov, 38, 6, dt);
    persp.updateProjectionMatrix();
    camera.position.set(0, 0, damp(camera.position.z, targetCamZ, 6, dt));
    camera.lookAt(0, 0, 0);

    const idleBreath = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.9) * 0.025;
    const targetY = (compact ? 1.08 : 0.0) + idleBreath;

    group.position.x = damp(group.position.x, target.laneX, 6, dt);
    group.position.y = damp(group.position.y, targetY, 6, dt);
    group.position.z = 0;
    group.rotation.x = damp(group.rotation.x, 0.05, 5, dt);
    group.rotation.y = damp(group.rotation.y, reducedMotion ? 0 : target.rotY, 5, dt);
    group.rotation.z = damp(group.rotation.z, target.rotZ, 5, dt);

    const s = damp(group.scale.x || target.scale, target.scale, 6, dt);
    group.scale.setScalar(s);

    rimLightIntensity.current = 2.4;
  });

  return (
    <>
      <group ref={rig} position={[-2.2, 0, 0]} scale={0.82}>
        {parts.map((part) => (
          <group key={part.key} position={part.assembled}>
            <mesh
              geometry={part.geometry}
              material={part.material}
              renderOrder={part.renderOrder}
            />
          </group>
        ))}
        <GroundedGlow />
      </group>

      <OneDrop position={[-1.95, 0.7, 0.1]} floor={-1.52} />
    </>
  );
}
