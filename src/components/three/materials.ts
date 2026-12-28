import * as THREE from 'three';
import { QualityConfig } from './quality';

export type VesselMaterials = {
  glass: THREE.MeshPhysicalMaterial;
  serum: THREE.MeshPhysicalMaterial;
  silver: THREE.MeshPhysicalMaterial;
  cap: THREE.MeshPhysicalMaterial;
  teal: THREE.MeshStandardMaterial;
  label: THREE.MeshBasicMaterial;
  pipette: THREE.MeshPhysicalMaterial;
  matteWhite: THREE.MeshPhysicalMaterial;
  shadow: THREE.MeshBasicMaterial;
};

/**
 * One material recipe per quality tier. Glass transmission is the single most
 * expensive feature, so it only exists on high; medium fakes it with alpha and
 * a strong clearcoat. Silver is the permanent cap/collar/lid finish, brushed
 * with a procedural roughness map.
 */
export function createVesselMaterials(
  quality: QualityConfig,
  brushed: THREE.Texture | null,
): VesselMaterials {
  const transmission = quality.transmission > 0;

  const glass = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    metalness: 0,
    roughness: transmission ? 0.08 : 0.14,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    ior: 1.48,
    reflectivity: 0.98,
    envMapIntensity: 1.75,
    transmission: transmission ? quality.transmission : 0,
    thickness: transmission ? 0.65 : 0,
    attenuationColor: new THREE.Color('#B8E2EA'),
    attenuationDistance: transmission ? 0.78 : 1,
    iridescence: transmission ? 0.12 : 0,
    iridescenceIOR: 1.3,
    transparent: !transmission,
    opacity: transmission ? 1 : quality.glassOpacity + 0.16,
    depthWrite: false,
    side: THREE.FrontSide,
  });

  const serum = new THREE.MeshPhysicalMaterial({
    color: '#C4E9EE',
    roughness: 0.2,
    metalness: 0,
    clearcoat: 0.7,
    clearcoatRoughness: 0.24,
    envMapIntensity: 0.9,
    transparent: true,
    opacity: 0.94,
  });

  // Lower collar: brushed anodized silver collar, crisp metal with a fine grain.
  const silver = new THREE.MeshPhysicalMaterial({
    color: '#E9EEEF',
    metalness: 0.9,
    roughness: 0.22,
    roughnessMap: brushed ?? undefined,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    envMapIntensity: 2.1,
  });

  // Upper dropper cap/frosted bulb: matte-satin white with no metal, slight sheen.
  const capMaterial = new THREE.MeshPhysicalMaterial({
    color: '#F8FAFA',
    metalness: 0,
    roughness: 0.45,
    sheen: 0.3,
    clearcoat: 0.4,
    clearcoatRoughness: 0.45,
    envMapIntensity: 1.05,
  });

  const teal = new THREE.MeshStandardMaterial({
    color: '#17A2A8',
    metalness: 0.55,
    roughness: 0.26,
    envMapIntensity: 1.1,
  });

  const label = new THREE.MeshBasicMaterial({
    color: '#FFFFFF',
    toneMapped: false,
    side: THREE.FrontSide,
  });

  const pipette = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    roughness: 0.05,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    transparent: true,
    opacity: transmission ? 0.52 : 0.38,
    envMapIntensity: 1,
    depthWrite: false,
  });

  const matteWhite = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    roughness: 0.42,
    metalness: 0,
    clearcoat: 0.4,
    clearcoatRoughness: 0.45,
    reflectivity: 0.45,
    envMapIntensity: 1.05,
  });

  const shadow = new THREE.MeshBasicMaterial({
    color: '#E9EEEF',
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });

  return { glass, serum, silver, cap: capMaterial, teal, label, pipette, matteWhite, shadow };
}
