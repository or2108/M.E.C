export type QualityTier = 'high' | 'medium' | 'low';

export type QualityConfig = {
  tier: QualityTier;
  dprCeiling: number;
  antialias: boolean;
  transmission: number;
  glassOpacity: number;
  condensationCount: number;
  environmentResolution: number;
  caustic: boolean;
  idleFloat: boolean;
  glintLight: boolean;
  labelSize: number;
  brushedSize: number;
};

export const QUALITY: Record<QualityTier, QualityConfig> = {
  high: {
    tier: 'high',
    dprCeiling: 1.5,
    antialias: true,
    transmission: 0.7,
    glassOpacity: 0.32,
    condensationCount: 36,
    environmentResolution: 256,
    caustic: true,
    idleFloat: true,
    glintLight: true,
    labelSize: 1024,
    brushedSize: 512,
  },
  medium: {
    tier: 'medium',
    dprCeiling: 1.25,
    antialias: false,
    transmission: 0.35,
    glassOpacity: 0.45,
    condensationCount: 14,
    environmentResolution: 128,
    caustic: false,
    idleFloat: true,
    glintLight: true,
    labelSize: 512,
    brushedSize: 256,
  },
  low: {
    tier: 'low',
    dprCeiling: 1,
    antialias: false,
    transmission: 0,
    glassOpacity: 0.38,
    condensationCount: 0,
    environmentResolution: 0,
    caustic: false,
    idleFloat: false,
    glintLight: false,
    labelSize: 512,
    brushedSize: 256,
  },
};

export function getQualityConfig(tier: QualityTier): QualityConfig {
  return QUALITY[tier];
}

export function nextTier(tier: QualityTier): QualityTier {
  return tier === 'high' ? 'medium' : 'low';
}

export function probeWebGL2(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function detectQuality(): {
  tier: QualityTier;
  reducedMotion: boolean;
  hasWebGL2: boolean;
} {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasWebGL2 = probeWebGL2();

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const saveData = nav.connection?.saveData === true;
  const memory = nav.deviceMemory;
  const cores = nav.hardwareConcurrency || 4;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const compact = window.matchMedia('(max-width: 1199px)').matches;

  let tier: QualityTier = 'high';

  if (!hasWebGL2 || saveData || (memory !== undefined && memory <= 2)) {
    tier = 'low';
  } else if (coarse || compact || cores <= 4 || (memory !== undefined && memory < 8)) {
    tier = 'medium';
  }

  return { tier, reducedMotion, hasWebGL2 };
}
