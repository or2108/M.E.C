'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { useDrawer } from '@/components/providers/DrawerProvider';

/**
 * Minimal two-item header: the brand lockup on the inline-start (right in
 * RTL) and the circular menu button on the inline-end. Every destination
 * lives in the fullscreen Fast-Travel drawer; no inline navigation or CTA.
 */
export function Header() {
  const [isSolid, setIsSolid] = useState(false);
  const { isOpen: drawerOpen, openDrawer } = useDrawer();

  useEffect(() => {
    const onScroll = () => setIsSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${isSolid ? 'is-solid' : ''}`} id="siteHeader" role="banner">
      <div className="site-header__bar">
        <div className="shell header-inner">
          <Link href="/" className="brand" aria-label="Shirley Cosmetic · קוסמטיקה וטיפוח — חזרה לדף הבית">
            <BrandLogo variant="compact" />
          </Link>

          <button
            className="menu-trigger"
            type="button"
            onClick={(event) => openDrawer(event.currentTarget)}
            aria-label="פתיחת תפריט"
            aria-expanded={drawerOpen}
            aria-controls="drawer"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
