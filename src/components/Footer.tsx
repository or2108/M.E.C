import Link from 'next/link';
import { Instagram, Facebook, MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { TikTokIcon } from '@/components/icons';

const NAV = [
  { href: '/', label: 'הבית' },
  { href: '/about', label: 'אודות' },
  { href: '/treatments', label: 'טיפולים' },
  { href: '/shop', label: 'חנות' },
  { href: '/pricing', label: 'מחירון' },
  { href: '/contact', label: 'צור קשר' },
];

export function Footer() {
  return (
    <div className="footer" id="footer" role="contentinfo">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Link href="/" className="brand" aria-label="Shirley Cosmetic · קוסמטיקה וטיפוח — חזרה לדף הבית">
              <BrandLogo variant="full" />
            </Link>
            <p>קליניקה פרטית לקוסמטיקה רפואית בכפר יונה. מעל 20 שנה של אבחון מדויק, פרוטוקולים מבוססי מדע וטיפול אישי שניתן כולו על ידי שירלי ימין.</p>
            <div className="footer__social">
              <a href="https://www.instagram.com/shirleyyamin/" target="_blank" rel="noopener noreferrer" aria-label="אינסטגרם"><Instagram size={18} aria-hidden="true" /></a>
              <a href="https://www.facebook.com/100063582759844/" target="_blank" rel="noopener noreferrer" aria-label="פייסבוק"><Facebook size={18} aria-hidden="true" /></a>
              <a href="https://www.tiktok.com/@shirley.y" target="_blank" rel="noopener noreferrer" aria-label="טיקטוק"><TikTokIcon size={17} /></a>
            </div>
          </div>

          <div className="footer__cols">
            <div>
              <h3>ניווט</h3>
              <div className="footer__links">
                {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
              </div>
            </div>

            <div>
              <h3>הקליניקה</h3>
              <div className="footer__links">
                <Link href="/treatments">תפריט טיפולים</Link>
                <Link href="/shop">חנות מוצרים</Link>
                <Link href="/pricing">מחירון</Link>
                <Link href="/booking">קביעת תור</Link>
                <Link href="/contact">מיקום ושעות</Link>
              </div>
            </div>

            <div>
              <h3>יצירת קשר</h3>
              <ul className="footer__contact">
                <li><MapPin size={18} aria-hidden="true" /><span>שדרות מנחם בגין 56,<br />כפר יונה · בתיאום מראש</span></li>
                <li><Phone size={18} aria-hidden="true" /><a href="tel:0544410760" dir="ltr">054-441-0760</a></li>
                <li><MessageCircle size={18} aria-hidden="true" /><a href="https://wa.me/972544410760?text=היי%20שירלי,%20הגעתי%20דרך%20האתר%20ואשמח%20לייעוץ%20אישי." target="_blank" rel="noopener noreferrer">וואטסאפ אישי</a></li>
                <li><Clock size={18} aria-hidden="true" /><span>א׳–ה׳ <bdi dir="ltr">09:00–19:00</bdi><br />ו׳ ושבת סגורים</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">Shirley</div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Shirley Cosmetic · שירלי ימין. כל הזכויות שמורות.</p>
          <p>המחירים באתר הם מחירי התחלה. המחיר הסופי נקבע לאחר אבחון אישי.</p>
        </div>
      </div>
    </div>
  );
}
