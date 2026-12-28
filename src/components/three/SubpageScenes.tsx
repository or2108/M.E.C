'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ScrollTrigger } from '@/lib/gsap';
import { QualityConfig } from './quality';
import { SerumBottle } from './serumBottle';
import { createVesselMaterials } from './materials';
import { createBrushedTexture } from './textures';
import { OUTER_PETALS, INNER_PETALS } from '@/components/brandMarkGeometry';
import { clamp01, damp } from './stageMath';

/**
 * Inner pages keep their hero opaque; the stage object lives in the empty
 * column beside the copy and dissolves as the hero leaves the viewport, so it
 * never fights the editorial sections below. Scroll-driven only — no pointer.
 */
function useHeroFade() {
  const fade = useRef(1);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.page-hero') ?? document.getElementById('main');
    if (!hero) return;
    const root = document.documentElement;

    const trigger = ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom 35%',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        fade.current = 1 - clamp01(self.progress);
        root.style.setProperty('--stage-route-o', fade.current.toFixed(3));
      },
    });

    return () => {
      trigger.kill();
      root.style.removeProperty('--stage-route-o');
    };
  }, []);

  return fade;
}

function useCameraReset() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);
  }, [camera]);
}

/** Frosted jar quietly floating beside the shop + product copy. Scroll only. */
export function ShopScene({
  quality,
  reducedMotion,
  variant = 'jar',
}: {
  quality: QualityConfig;
  reducedMotion: boolean;
  variant?: 'jar' | 'wideJar';
}) {
  const rig = useRef<THREE.Group>(null);
  useHeroFade();
  const { size, camera } = useThree();
  useCameraReset();

  useFrame((state, delta) => {
    const g = rig.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const compact = size.width < 1200;

    // Steady camera — no pointer input, scroll position only via useHeroFade.
    camera.position.z = damp(camera.position.z, 5, 3.2, dt);
    camera.position.y = damp(camera.position.y, 0, 3.2, dt);
    camera.position.x = 0;
    camera.lookAt(0, 0, 0);

    // Gentle idle breath driven by clock only (no pointer).
    const t = state.clock.elapsedTime;
    const breathY = Math.sin(t * 0.7) * 0.02;
    const targetX = compact ? 0 : -1.55;
    const targetY = (compact ? 0.58 : 0.04) + breathY;
    const targetScale = compact ? 0.62 : 0.68;

    g.position.x = damp(g.position.x, targetX, 3.8, dt);
    g.position.y = damp(g.position.y, targetY, 3.8, dt);
    g.rotation.x = damp(g.rotation.x, 0.08, 3.8, dt);
    g.rotation.y = damp(g.rotation.y, 0.55, 3.8, dt);
    g.rotation.z = damp(g.rotation.z, -0.04, 3.8, dt);
    const s = damp(g.scale.x, targetScale, 3.8, dt);
    g.scale.setScalar(s);
  });

  return (
    <group ref={rig} position={[0, 0, 0]}>
      <SerumBottle
        variant={variant}
        quality={quality}
        productName={variant === 'wideJar' ? 'REPAIR MASK' : 'DAILY BALM'}
        volume={variant === 'wideJar' ? '50 ML · FIRMING' : '50 ML · UVA/UVB'}
      />
    </group>
  );
}

/** Three procedural glass serum ampoules. Scroll only — no pointer. */
export function TreatmentsScene({
  quality,
  reducedMotion,
}: {
  quality: QualityConfig;
  reducedMotion: boolean;
}) {
  const rig = useRef<THREE.Group>(null);
  const shellsRef = useRef<THREE.InstancedMesh>(null);
  const ringsRef = useRef<THREE.InstancedMesh>(null);
  useHeroFade();
  const { size, camera } = useThree();
  useCameraReset();

  const brushed = useMemo(() => createBrushedTexture(), []);
  const materials = useMemo(() => createVesselMaterials(quality, brushed), [quality, brushed]);

  const shellGeo = useMemo(() => {
    const points = [
      [0.0, -0.78],
      [0.2, -0.78],
      [0.24, -0.72],
      [0.24, 0.24],
      [0.14, 0.42],
      [0.11, 0.62],
      [0.14, 0.72],
      [0.0, 0.72],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    return new THREE.LatheGeometry(points, 48);
  }, []);

  const ringGeo = useMemo(() => new THREE.CylinderGeometry(0.145, 0.145, 0.13, 36), []);

  useEffect(() => {
    return () => {
      shellGeo.dispose();
      ringGeo.dispose();
      brushed?.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [shellGeo, ringGeo, brushed, materials]);

  const ampoules = useMemo(
    () => [
      { x: -0.64, y: -0.04, z: -0.18, rotY: -0.18, fillHeight: 0.56, fillColor: '#17A2A8' },
      { x: 0.0, y: 0.08, z: 0.22, rotY: 0.04, fillHeight: 0.78, fillColor: '#4EC3C8' },
      { x: 0.64, y: -0.06, z: -0.14, rotY: 0.2, fillHeight: 0.42, fillColor: '#2CB5BA' },
    ],
    [],
  );

  useFrame((state, delta) => {
    const g = rig.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const compact = size.width < 1200;
    const t = state.clock.elapsedTime;

    // Steady camera — no pointer input.
    camera.position.z = damp(camera.position.z, 5, 3.2, dt);
    camera.position.y = damp(camera.position.y, 0, 3.2, dt);
    camera.position.x = 0;
    camera.lookAt(0, 0, 0);

    // Clock-only idle breath (no pointer).
    const breathY = Math.sin(t * 0.55) * 0.018;
    const targetX = compact ? 0 : -1.55;
    const targetY = (compact ? 0.55 : -0.02) + breathY;
    const targetScale = compact ? 0.6 : 0.82;

    g.position.x = damp(g.position.x, targetX, 3.0, dt);
    g.position.y = damp(g.position.y, targetY, 3.0, dt);
    g.rotation.x = damp(g.rotation.x, -0.06, 3.0, dt);
    g.rotation.y = damp(g.rotation.y, 0.3, 3.0, dt);
    g.rotation.z = damp(g.rotation.z, 0, 3.0, dt);
    const s = damp(g.scale.x, targetScale, 3.0, dt);
    g.scale.setScalar(s);

    const shells = shellsRef.current;
    const rings = ringsRef.current;
    if (shells && rings) {
      const dummy = new THREE.Object3D();
      ampoules.forEach((amp, i) => {
        const bob = Math.sin(t * 0.9 + i * 1.2) * 0.045;
        dummy.position.set(amp.x, amp.y + bob, amp.z);
        dummy.rotation.set(0, amp.rotY, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        shells.setMatrixAt(i, dummy.matrix);

        dummy.position.set(amp.x, amp.y + bob + 0.66, amp.z);
        dummy.updateMatrix();
        rings.setMatrixAt(i, dummy.matrix);
      });
      shells.instanceMatrix.needsUpdate = true;
      rings.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rig}>
      <instancedMesh ref={shellsRef} args={[shellGeo, materials.glass, ampoules.length]} renderOrder={2} />
      <instancedMesh ref={ringsRef} args={[ringGeo, materials.silver, ampoules.length]} renderOrder={3} />
      {ampoules.map((amp, i) => (
        <mesh
          key={i}
          position={[amp.x, amp.y - 0.72 + amp.fillHeight / 2, amp.z]}
          renderOrder={1}
        >
          <cylinderGeometry args={[0.195, 0.195, amp.fillHeight, 32]} />
          <meshPhysicalMaterial
            color={amp.fillColor}
            roughness={0.18}
            metalness={0}
            clearcoat={0.7}
            transparent
            opacity={0.86}
          />
        </mesh>
      ))}
    </group>
  );
}

function petalShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-16, 16, -27, 42, -22, 62);
  shape.bezierCurveTo(-18, 79, -8, 91, 0, 100);
  shape.bezierCurveTo(8, 91, 18, 79, 22, 62);
  shape.bezierCurveTo(27, 42, 16, 16, 0, 0);
  return shape;
}

function rippleInnerShape() {
  const shape = new THREE.Shape();
  shape.moveTo(-54, -5.5);
  shape.bezierCurveTo(-38, -19.5, 38, -19.5, 54, -5.5);
  shape.bezierCurveTo(38, -12, -38, -12, -54, -5.5);
  return shape;
}

function rippleOuterShape() {
  const shape = new THREE.Shape();
  shape.moveTo(-72, -9.5);
  shape.bezierCurveTo(-46, -32, 46, -32, 72, -9.5);
  shape.bezierCurveTo(46, -23, -46, -23, -72, -9.5);
  return shape;
}

/** Faithful multi-layered 3D Shirley Cosmetic lotus + water-ripple sculpture. Scroll only. */
export function LotusScene({ reducedMotion }: { reducedMotion: boolean }) {
  const rig = useRef<THREE.Group>(null);
  useHeroFade();
  const { size, camera } = useThree();
  useCameraReset();

  const { petalGeo, innerWaveGeo, outerWaveGeo } = useMemo(() => {
    const petal = new THREE.ExtrudeGeometry(petalShape(), {
      depth: 7,
      bevelEnabled: true,
      bevelThickness: 2.6,
      bevelSize: 2.4,
      bevelSegments: 6,
      curveSegments: 24,
    });
    petal.scale(0.01, 0.01, 0.01);
    petal.translate(0, 0, -0.035);

    const waveOpts: THREE.ExtrudeGeometryOptions = {
      depth: 4.5,
      bevelEnabled: true,
      bevelThickness: 1.8,
      bevelSize: 1.6,
      bevelSegments: 5,
      curveSegments: 28,
    };

    const innerWave = new THREE.ExtrudeGeometry(rippleInnerShape(), waveOpts);
    innerWave.scale(0.01, 0.01, 0.01);
    innerWave.translate(0, 0, -0.0225);

    const outerWave = new THREE.ExtrudeGeometry(rippleOuterShape(), waveOpts);
    outerWave.scale(0.01, 0.01, 0.01);
    outerWave.translate(0, 0, -0.0225);

    return { petalGeo: petal, innerWaveGeo: innerWave, outerWaveGeo: outerWave };
  }, []);

  useEffect(() => {
    return () => {
      petalGeo.dispose();
      innerWaveGeo.dispose();
      outerWaveGeo.dispose();
    };
  }, [petalGeo, innerWaveGeo, outerWaveGeo]);

  const petals = useMemo(() => {
    const outer = OUTER_PETALS.map((p) => {
      const absA = Math.abs(p.angle);
      const z = 0.02 - (absA / 66) * 0.14;
      const tiltX = -0.06 - (absA / 66) * 0.08;
      return { angle: p.angle, scale: p.scale, z, tiltX, inner: false };
    });
    const inner = INNER_PETALS.map((p) => {
      const absA = Math.abs(p.angle);
      const z = 0.13 - (absA / 52) * 0.07;
      const tiltX = 0.05 - (absA / 52) * 0.04;
      return { angle: p.angle, scale: p.scale, z, tiltX, inner: true };
    });
    return [...outer, ...inner];
  }, []);

  useFrame((state, delta) => {
    const g = rig.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const compact = size.width < 1200;
    const t = state.clock.elapsedTime;

    // Steady camera — no pointer input.
    camera.position.z = damp(camera.position.z, 5, 3, dt);
    camera.position.y = damp(camera.position.y, 0, 3, dt);
    camera.position.x = 0;
    camera.lookAt(0, 0, 0);

    // Clock-only idle breath (no pointer).
    const breathY = Math.sin(t * 0.6) * 0.02;
    const breathRotY = Math.sin(t * 0.5) * 0.12;
    const targetX = compact ? 0 : -1.55;
    const targetY = (compact ? 0.55 : -0.18) + breathY;
    const targetRotX = 0.06;
    const targetRotY = breathRotY;
    const targetRotZ = 0;
    const targetScale = compact ? 0.88 : 1.08;

    g.position.x = damp(g.position.x, targetX, 3.0, dt);
    g.position.y = damp(g.position.y, targetY, 3.0, dt);
    g.rotation.x = damp(g.rotation.x, targetRotX, 3.0, dt);
    g.rotation.y = damp(g.rotation.y, targetRotY, 3.0, dt);
    g.rotation.z = damp(g.rotation.z, targetRotZ, 3.0, dt);
    const s = damp(g.scale.x, targetScale, 3.0, dt);
    g.scale.setScalar(s);
  });

  return (
    <group ref={rig}>
      {petals.map((petal, i) => (
        <group
          key={i}
          position={[0, 0, petal.z]}
          rotation={[petal.tiltX, 0, (-petal.angle * Math.PI) / 180]}
        >
          <mesh
            geometry={petalGeo}
            scale={[petal.scale, petal.scale, petal.inner ? 0.95 : 1.15]}
            renderOrder={petal.inner ? 3 : 2}
          >
            <meshPhysicalMaterial
              color={petal.inner ? '#E6F7F8' : petal.angle === 0 ? '#17A2A8' : '#28B8BE'}
              roughness={petal.inner ? 0.28 : 0.2}
              metalness={0.04}
              transmission={0.42}
              thickness={0.35}
              ior={1.45}
              clearcoat={1}
              clearcoatRoughness={0.12}
              iridescence={0.18}
              iridescenceIOR={1.32}
              envMapIntensity={1.5}
              transparent
              opacity={petal.inner ? 0.94 : 0.96}
            />
          </mesh>
        </group>
      ))}
      <mesh geometry={innerWaveGeo} position={[0, 0, 0.08]} renderOrder={4}>
        <meshPhysicalMaterial
          color="#28B8BE"
          roughness={0.2}
          metalness={0.05}
          transmission={0.35}
          thickness={0.28}
          ior={1.45}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.5}
          transparent
          opacity={0.95}
        />
      </mesh>
      <mesh geometry={outerWaveGeo} position={[0, 0, -0.02]} renderOrder={1}>
        <meshPhysicalMaterial
          color="#4EC3C8"
          roughness={0.26}
          metalness={0.04}
          transmission={0.45}
          thickness={0.22}
          ior={1.45}
          clearcoat={0.95}
          clearcoatRoughness={0.14}
          envMapIntensity={1.35}
          transparent
          opacity={0.72}
        />
      </mesh>
    </group>
  );
}
