'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { ThreeElements } from '@react-three/fiber';
import { QualityConfig } from './quality';
import { createVesselMaterials, VesselMaterials } from './materials';
import { createBrushedTexture, useLabelTexture } from './textures';

export type VesselVariant = 'bottle' | 'jar' | 'wideJar';

export type VesselPartKey =
  | 'cap'
  | 'collar'
  | 'accent'
  | 'pipette'
  | 'glass'
  | 'serum'
  | 'label';

export type VesselPart = {
  key: VesselPartKey;
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  /** Local position when the vessel is assembled. */
  assembled: THREE.Vector3;
  /** Local position in the exploded formula layout. */
  exploded: THREE.Vector3;
  renderOrder: number;
};

function lathe(points: Array<[number, number]>, segments: number) {
  return new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
}

function centerGeometry(geometry: THREE.BufferGeometry) {
  geometry.computeBoundingBox();
  const center = geometry.boundingBox?.getCenter(new THREE.Vector3()) ?? new THREE.Vector3();
  geometry.translate(-center.x, -center.y, -center.z);
  return center;
}

function makePart(
  key: VesselPartKey,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  /** Travel distance from the assembled position to the dissected layout. */
  explodeOffset: [number, number, number],
  renderOrder = 0,
  assembledOffset: [number, number, number] = [0, 0, 0],
): VesselPart {
  const assembled = centerGeometry(geometry).add(new THREE.Vector3(...assembledOffset));
  return {
    key,
    geometry,
    material,
    assembled,
    exploded: assembled.clone().add(new THREE.Vector3(...explodeOffset)),
    renderOrder,
  };
}

type VesselGeometries = Record<VesselPartKey, THREE.BufferGeometry>;

function bottleGeometries(): VesselGeometries {
  const glass = lathe(
    [
      [0.0, -1.42],
      [0.3, -1.42],
      [0.47, -1.42],
      [0.565, -1.405],
      [0.6, -1.355],
      [0.6, -1.3],
      [0.6, -0.62],
      [0.6, -0.06],
      [0.582, 0.0],
      [0.535, 0.04],
      [0.455, 0.072],
      [0.375, 0.112],
      [0.318, 0.168],
      [0.3, 0.23],
      [0.3, 0.3],
    ],
    96,
  );

  const serum = lathe(
    [
      [0.0, -1.39],
      [0.3, -1.39],
      [0.465, -1.39],
      [0.52, -1.36],
      [0.536, -1.29],
      [0.536, -0.2],
      [0.51, -0.09],
      [0.42, -0.035],
      [0.2, -0.02],
      [0.0, -0.018],
    ],
    72,
  );

  // Brushed silver collar — seated flush onto the glass shoulder (no gap).
  const collar = lathe(
    [
      [0.3, 0.08],
      [0.44, 0.08],
      [0.465, 0.115],
      [0.465, 0.18],
      [0.412, 0.215],
      [0.412, 0.66],
      [0.434, 0.69],
      [0.434, 0.76],
      [0.402, 0.785],
      [0.0, 0.785],
    ],
    96,
  );

  // Frosted satin dropper cap — seated directly on top of the silver collar.
  const cap = lathe(
    [
      [0.0, 0.78],
      [0.402, 0.78],
      [0.436, 0.798],
      [0.44, 0.88],
      [0.432, 0.99],
      [0.404, 1.08],
      [0.34, 1.155],
      [0.25, 1.215],
      [0.15, 1.265],
      [0.07, 1.292],
      [0.0, 1.3],
    ],
    96,
  );

  // Inner glass pipette, visible through the frosted wall.
  const pipette = lathe(
    [
      [0.0, -0.62],
      [0.012, -0.6],
      [0.02, -0.4],
      [0.03, 0.0],
      [0.038, 0.42],
      [0.05, 0.8],
      [0.0, 0.84],
    ],
    40,
  );

  const accent = new THREE.TorusGeometry(0.412, 0.011, 10, 72);
  accent.rotateX(Math.PI / 2);

  const label = new THREE.CylinderGeometry(0.604, 0.604, 1.12, 64, 1, true, -1.0, 2.0);

  return { glass, serum, collar, cap, pipette, accent, label };
}

function jarGeometries(wide: boolean): VesselGeometries {
  const w = wide ? 1.3 : 1;
  const h = wide ? 0.8 : 1;

  const glass = lathe(
    [
      [0.0, -0.68 * h],
      [0.62 * w, -0.68 * h],
      [0.72 * w, -0.64 * h],
      [0.76 * w, -0.55 * h],
      [0.76 * w, 0.44 * h],
      [0.72 * w, 0.52 * h],
      [0.62 * w, 0.55 * h],
      [0.0, 0.55 * h],
    ],
    80,
  );

  const serum = lathe(
    [
      [0.0, -0.6 * h],
      [0.58 * w, -0.6 * h],
      [0.66 * w, -0.55 * h],
      [0.66 * w, -0.08 * h],
      [0.6 * w, -0.02 * h],
      [0.0, -0.02 * h],
    ],
    64,
  );

  // Wide brushed-silver lid, permanently metal.
  const collar = lathe(
    [
      [0.0, 0.5 * h],
      [0.7 * w, 0.5 * h],
      [0.75 * w, 0.54 * h],
      [0.75 * w, 0.6 * h],
      [0.0, 0.6 * h],
    ],
    72,
  );

  const cap = lathe(
    [
      [0.0, 0.6 * h],
      [0.8 * w, 0.6 * h],
      [0.84 * w, 0.64 * h],
      [0.84 * w, 0.92 * h],
      [0.79 * w, 0.97 * h],
      [0.53 * w, 0.99 * h],
      [0.0, 0.99 * h],
    ],
    80,
  );

  const accent = new THREE.TorusGeometry(0.78 * w, 0.009, 8, 72);
  accent.rotateX(Math.PI / 2);

  const pipette = lathe(
    [
      [0.0, -0.4 * h],
      [0.02, -0.36 * h],
      [0.03, 0.1 * h],
      [0.05, 0.45 * h],
      [0.0, 0.48 * h],
    ],
    24,
  );

  const label = new THREE.CylinderGeometry(
    0.765 * w,
    0.765 * w,
    0.56 * h,
    64,
    1,
    true,
    -1.1,
    2.2,
  );

  return { glass, serum, collar, cap, pipette, accent, label };
}

/**
 * Dissection offsets, measured from each part's assembled position. The glass
 * body is the anchor, the cap + collar lift away, the serum and label drop.
 */
const EXPLODE: Record<VesselVariant, Partial<Record<VesselPartKey, [number, number, number]>>> = {
  bottle: {
    cap: [0, 0.46, 0],
    collar: [0, 0.24, 0],
    accent: [0, 0.24, 0],
    pipette: [0, 0.1, 0],
    glass: [0, 0, 0],
    serum: [0, -0.34, 0],
    label: [0, -0.62, 0],
  },
  jar: {
    cap: [0, 0.36, 0],
    collar: [0, 0.18, 0],
    accent: [0, 0.18, 0],
    pipette: [0, 0.1, 0],
    glass: [0, 0, 0],
    serum: [0, -0.26, 0],
    label: [0, -0.42, 0],
  },
  wideJar: {
    cap: [0, 0.32, 0],
    collar: [0, 0.16, 0],
    accent: [0, 0.16, 0],
    pipette: [0, 0.08, 0],
    glass: [0, 0, 0],
    serum: [0, -0.22, 0],
    label: [0, -0.36, 0],
  },
};

export type VesselAssets = {
  parts: VesselPart[];
  materials: VesselMaterials;
  dispose: () => void;
};

export function useVesselAssets(
  variant: VesselVariant,
  quality: QualityConfig,
  label?: { productName: string; volume: string },
): VesselAssets {
  const texture = useLabelTexture(
    label?.productName ?? 'HYALURONIC SERUM',
    label?.volume ?? '30 ML',
    quality.labelSize,
  );

  const brushed = useMemo(() => {
    if (typeof document === 'undefined') return null;
    return createBrushedTexture(quality.brushedSize);
  }, [quality.brushedSize]);

  const materials = useMemo(
    () => createVesselMaterials(quality, brushed),
    [quality, brushed],
  );

  const parts = useMemo(() => {
    const geo = variant === 'bottle' ? bottleGeometries() : jarGeometries(variant === 'wideJar');
    const explode = EXPLODE[variant];
    const labelY = variant === 'bottle' ? -0.73 : variant === 'jar' ? 0 : 0;
    const accentY = variant === 'bottle' ? 0.72 : variant === 'jar' ? 0.55 : 0.44;

    const list: VesselPart[] = [
      makePart('glass', geo.glass, materials.glass, explode.glass ?? [0, 0, 0], 2),
      makePart('serum', geo.serum, materials.serum, explode.serum ?? [0, 0, 0], 1),
      makePart('label', geo.label, materials.label, explode.label ?? [0, 0, 0], 3, [0, labelY, 0]),
      makePart('collar', geo.collar, materials.silver, explode.collar ?? [0, 0, 0], 4),
      makePart('accent', geo.accent, materials.teal, explode.accent ?? [0, 0, 0], 5, [0, accentY, 0]),
      makePart('cap', geo.cap, materials.cap, explode.cap ?? [0, 0, 0], 6),
    ];

    if (variant === 'bottle') {
      list.splice(3, 0, makePart('pipette', geo.pipette, materials.pipette, explode.pipette ?? [0, 0, 0], 0));
    }

    return list;
  }, [variant, materials]);

  useEffect(() => {
    if (!texture) return;
    materials.label.map = texture;
    materials.label.needsUpdate = true;
  }, [texture, materials]);

  useEffect(
    () => () => {
      parts.forEach((p) => p.geometry.dispose());
      Object.values(materials).forEach((m) => m.dispose());
      brushed?.dispose();
    },
    [parts, materials, brushed],
  );

  const dispose = () => {
    parts.forEach((p) => p.geometry.dispose());
    Object.values(materials).forEach((m) => m.dispose());
    brushed?.dispose();
  };

  return { parts, materials, dispose };
}

export function SerumBottle({
  variant = 'bottle',
  quality,
  productName,
  volume,
  ...groupProps
}: {
  variant?: VesselVariant;
  quality: QualityConfig;
  productName?: string;
  volume?: string;
} & ThreeElements['group']) {
  const { parts } = useVesselAssets(variant, quality, {
    productName: productName ?? 'HYALURONIC SERUM',
    volume: volume ?? '30 ML',
  });

  return (
    <group {...groupProps}>
      {parts.map((part) => (
        <mesh
          key={part.key}
          geometry={part.geometry}
          material={part.material}
          position={part.assembled}
          renderOrder={part.renderOrder}
        />
      ))}
    </group>
  );
}
