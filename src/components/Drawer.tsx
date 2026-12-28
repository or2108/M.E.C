'use client';

import { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, CalendarDays, MapPin, Phone, Clock, Instagram, Facebook, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { TikTokIcon, WhatsAppIcon } from '@/components/icons';
import { useDrawer } from '@/components/providers/DrawerProvider';

const NAV = [
  { href: '/', label: 'הבית', en: 'Home', num: '01' },
  { href: '/about', label: 'אודות', en: 'About', num: '02' },
  { href: '/treatments', label: 'טיפולים', en: 'Treatments', num: '03' },
  { href: '/shop', label: 'חנות', en: 'Shop', num: '04' },
  { href: '/pricing', label: 'מחירון', en: 'Pricing', num: '05' },
  { href: '/booking', label: 'תור', en: 'Booking', num: '06' },
  { href: '/contact', label: 'צור קשר', en: 'Contact', num: '07' },
];

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Fullscreen RTL "Fast Travel" menu. One dialog, a hard focus trap, and a
 * single staggered reveal — no nested panels, no visual seams.
 */
export function Drawer() {
  const { isOpen, closeDrawer } = useDrawer();
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => closeDrawer(), [closeDrawer]);
  const handleNavClick = useCallback(() => closeDrawer({ restoreFocus: false }), [closeDrawer]);

  useEffect(() => {
    const root = drawerRef.current;
    if (!root) return;
    if (isOpen) {
      root.removeAttribute('inert');
    } else {
      root.setAttribute('inert', '');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const raf = requestAnimationFrame(() => closeButtonRef.current?.focus({ preventScroll: true }));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeDrawer]);

  return (
    <div
      ref={drawerRef}
      className={`drawer fast-travel ${isOpen ? 'is-open' : ''}`}
      id="drawer"
      aria-hidden={!isOpen}
    >
      <div className="drawer__veil" onClick={handleClose} />

      <aside
        ref={panelRef}
        className="drawer__panel fast-travel__panel"
        role="dialog"
        aria-modal="true"
        aria-label="תפריט ניווט מהיר"
      >
        <div className="fast-travel__top">
          <Link
            href="/"
            className="fast-travel__brand"
            aria-label="Shirley Cosmetic · חזרה לדף הבית"
            onClick={handleNavClick}
          >
            <BrandLogo variant="compact" />
          </Link>

          <span className="fast-travel__meta" aria-hidden="true">
            <span>FAST TRAVEL</span>
            <span className="fast-travel__meta-dot" />
            <span>תפריט</span>
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            className="fast-travel__close"
            onClick={handleClose}
            aria-label="סגירת התפריט"
          >
            <span>סגירה</span>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="fast-travel__body">
          <nav className="fast-travel__nav" aria-label="ניווט ראשי">
            {NAV.map((item) => {
              const isCurrent =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`fast-travel__item ${isCurrent ? 'is-current' : ''}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={handleNavClick}
                >
                  <span className="fast-travel__num" aria-hidden="true">
                    {item.num}
                  </span>
                  <span className="fast-travel__label">{item.label}</span>
                  <span className="fast-travel__en" aria-hidden="true">
                    {item.en}
                  </span>
                  <ArrowLeft className="fast-travel__arrow" size={22} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <aside className="fast-travel__rail" aria-label="פרטי הקליניקה">
            <div className="fast-travel__rail-block fast-travel__rail-block--clinic">
              <p className="fast-travel__rail-title">הקליניקה</p>
              <a
                href="https://maps.google.com/?q=%D7%A9%D7%93%D7%A8%D7%95%D7%AA%20%D7%9E%D7%A0%D7%97%D7%9D%20%D7%91%D7%92%D7%99%D7%9F%2056%2C%20%D7%9B%D7%A4%D7%A8%20%D7%99%D7%95%D7%A0%D7%94"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={18} aria-hidden="true" />
                שדרות מנחם בגין 56, כפר יונה
              </a>
              <a href="tel:0544410760" dir="ltr">
                <Phone size={18} aria-hidden="true" />
                054-441-0760
              </a>
              <span className="fast-travel__hours">
                <Clock size={18} aria-hidden="true" />
                <span>
                  א׳–ה׳ <bdi dir="ltr">09:00–19:00</bdi>
                  <br />
                  ו׳ ושבת סגורים
                </span>
              </span>
            </div>

            <div className="fast-travel__rail-block fast-travel__rail-block--booking">
              <p className="fast-travel__rail-title">קביעת תור</p>
              <div className="fast-travel__actions">
                <Link href="/booking" className="btn btn--sm fast-travel__cta" onClick={handleNavClick}>
                  <CalendarDays size={16} aria-hidden="true" />
                  לקביעת תור
                </Link>
                <a
                  className="fast-travel__wa"
                  href="https://wa.me/972544410760?text=היי%20שירלי,%20הגעתי%20דרך%20האתר%20ואשמח%20לייעוץ%20אישי."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} />
                  <span>וואטסאפ</span>
                </a>
              </div>
            </div>

            <div className="fast-travel__social">
              <a href="https://www.instagram.com/shirleyyamin/" target="_blank" rel="noopener noreferrer" aria-label="אינסטגרם">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/100063582759844/" target="_blank" rel="noopener noreferrer" aria-label="פייסבוק">
                <Facebook size={18} aria-hidden="true" />
              </a>
              <a href="https://www.tiktok.com/@shirley.y" target="_blank" rel="noopener noreferrer" aria-label="טיקטוק">
                <TikTokIcon size={17} />
              </a>
            </div>
          </aside>
        </div>

        <div className="fast-travel__foot">
          <span>Shirley Cosmetic · קוסמטיקה וטיפוח</span>
          <span className="fast-travel__foot-rule" aria-hidden="true" />
          <span>KFAR YONA · MEDICAL ESTHETIC</span>
        </div>
      </aside>
    </div>
  );
}
