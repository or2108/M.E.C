'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageBus } from './stageBus';
import { damp } from './stageMath';

/**
 * A single serum drop with honest gravity and velocity lag: it stretches on the
 * way down, squashes on impact, then a caustic ring blooms on the floor.
 */
export function OneDrop({
  position = [0, 0.9, 0] as [number, number, number],
  floor = -1.62,
}: {
  position?: [number, number, number];
  floor?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const state = useRef({
    seen: stageBus.dispensePulse,
    alive: 0,
    y: 0,
    x: 0,
    vy: 0,
    vx: 0,
    ripple: 0,
  });

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = state.current;
    const g = group.current;
    const r = ring.current;

    if (g && stageBus.dispensePulse !== s.seen) {
      s.seen = stageBus.dispensePulse;
      s.alive = 1;
      s.y = 0;
      s.x = 0;
      s.vy = -0.25;
      s.vx = (Math.random() - 0.5) * 0.18;
      s.ripple = 0;
      g.scale.set(0.7, 1.15, 0.7);
    }

    if (s.alive > 0.001 && g) {
      g.visible = true;
      s.vy -= 7.4 * dt;
      s.y += s.vy * dt;
      s.x += s.vx * dt;
      s.vx = damp(s.vx, 0, 1.6, dt);

      const stretch = 1 + Math.min(Math.abs(s.vy) * 0.16, 1.15);
      const squash = 1 / Math.sqrt(stretch);
      g.position.set(position[0] + s.x, position[1] + s.y, position[2]);
      g.scale.set(squash, stretch, squash);
      g.rotation.z = -s.vx * 0.8;

      if (s.y < floor - position[1]) {
        s.alive = 0;
        s.ripple = 1;
      }
    } else if (g) {
      g.visible = false;
    }

    if (r) {
      s.ripple = damp(s.ripple, 0, 2.2, dt);
      const p = 1 - s.ripple;
      r.visible = s.ripple > 0.02;
      const scale = 0.22 + p * 1.5;
      r.scale.setScalar(scale);
      (r.material as THREE.MeshBasicMaterial).opacity = s.ripple * 0.35;
      r.position.set(position[0] + s.x, floor + 0.012, position[2]);
    }
  });

  return (
    <>
      <group ref={group} position={position} visible={false}>
        <mesh scale={[0.72, 1.18, 0.72]}>
          <sphereGeometry args={[0.058, 24, 24]} />
          <meshPhysicalMaterial
            color="#DFF5F6"
            roughness={0.04}
            metalness={0}
            clearcoat={1}
            clearcoatRoughness={0.02}
            transparent
            opacity={0.9}
            envMapIntensity={1.3}
          />
        </mesh>
      </group>

      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[position[0], floor + 0.012, position[2]]} visible={false}>
        <ringGeometry args={[0.86, 0.92, 64]} />
        <meshBasicMaterial color="#4EC3C8" transparent opacity={0.3} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}
