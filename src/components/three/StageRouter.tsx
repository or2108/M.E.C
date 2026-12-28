'use client';

import { usePathname } from 'next/navigation';
import { QualityConfig } from './quality';
import { HomeScene } from './HomeScene';
import { LotusScene, ShopScene, TreatmentsScene } from './SubpageScenes';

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

  if (pathname.startsWith('/shop')) {
    return (
      <ShopScene
        key={pathname}
        quality={quality}
        reducedMotion={reducedMotion}
        variant="jar"
      />
    );
  }

  // Product detail keeps its typographic specimen panel; the 360° vessel
  // viewer arrives in Wave 2, so no stage object here yet.
  if (pathname.startsWith('/product')) {
    return null;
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
