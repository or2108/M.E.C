'use client';

import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { QualityConfig } from './quality';
import { SerumBottle, VesselVariant } from './serumBottle';
import { damp } from './stageMath';

export type SeatControlState = {
  targetRotY: number;
  targetRotX: number;
  velocityY: number;
  isDragging: boolean;
  resetToken: number;
};

type StageSeatProps = {
  variant: VesselVariant;
  quality: QualityConfig;
  productName: string;
  volume: string;
  reducedMotion: boolean;
  controlRef: MutableRefObject<SeatControlState>;
  onAngleChange?: (deg: number) => void;
};

/**
 * Interactive 360° turntable seat for a single product vessel.
 * Reads target rotation and inertia velocity from `controlRef` and emits
 * normalized 0..359° angle updates for the accessible readout.
 */
export function StageSeat({
  variant,
  quality,
  productName,
  volume,
  reducedMotion,
  controlRef,
  onAngleChange,
}: StageSeatProps) {
  const rigRef = useRef<THREE.Group>(null);
  const lastReportedDeg = useRef<number>(-1);
  const lastResetToken = useRef<number>(controlRef.current.resetToken);

  useEffect(() => {
    lastReportedDeg.current = -1;
  }, [variant, productName]);

  useFrame((state, delta) => {
    const rig = rigRef.current;
    if (!rig) return;

    const dt = Math.min(delta, 0.05);
    const ctrl = controlRef.current;

    if (ctrl.resetToken !== lastResetToken.current) {
      lastResetToken.current = ctrl.resetToken;
      ctrl.targetRotY = 0;
      ctrl.targetRotX = 0.06;
      ctrl.velocityY = 0;
    }

    if (!ctrl.isDragging) {
      if (Math.abs(ctrl.velocityY) > 0.0002) {
        ctrl.targetRotY += ctrl.velocityY * dt * 60;
        ctrl.velocityY *= Math.pow(0.92, dt * 60);
      } else {
        ctrl.velocityY = 0;
        if (!reducedMotion) {
          ctrl.targetRotY += dt * 0.18;
        }
      }
    }

    rig.rotation.y = damp(rig.rotation.y, ctrl.targetRotY, 10, dt);
    rig.rotation.x = damp(rig.rotation.x, ctrl.targetRotX, 10, dt);

    const idleFloat = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.1) * 0.025;
    rig.position.y = damp(rig.position.y, idleFloat, 6, dt);

    if (onAngleChange) {
      const rawDeg = Math.round(((rig.rotation.y * 180) / Math.PI) % 360);
      const normalized = ((rawDeg % 360) + 360) % 360;
      if (normalized !== lastReportedDeg.current) {
        lastReportedDeg.current = normalized;
        onAngleChange(normalized);
      }
    }
  });

  const baseScale = variant === 'bottle' ? 0.92 : variant === 'wideJar' ? 1.05 : 1.08;

  return (
    <group ref={rigRef} scale={baseScale} rotation={[0.06, 0, 0]}>
      <SerumBottle
        variant={variant}
        quality={quality}
        productName={productName}
        volume={volume}
      />
    </group>
  );
}
