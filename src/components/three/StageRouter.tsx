'use client';

import { usePathname } from 'next/navigation';
import { QualityConfig } from './quality';
import { HomeScene } from './HomeScene';
import { LotusScene, TreatmentsScene } from './SubpageScenes';

export function StageRouter({
  quality,
  reducedMotion,
}: {
  quality: QualityConfig;
  reducedMotion: boolean;
}) {
  const pathname = usePathname();

  if (pathname === '/') {
    return <HomeScene quality={quality} reducedMotion={reducedMotion} />;
  }

  if (pathname.startsWith('/treatments')) {
    return <TreatmentsScene quality={quality} reducedMotion={reducedMotion} />;
  }

  if (pathname.startsWith('/about') || pathname.startsWith('/contact')) {
    return <LotusScene reducedMotion={reducedMotion} />;
  }

  // /pricing and /booking stay deliberately type-only: no stage object.
  return null;
}
