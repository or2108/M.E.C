import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Phone } from 'lucide-react';
import { SiteFrame } from '@/components/SiteFrame';
import { CTA } from '@/components/CTA';
import { WhatsAppIcon } from '@/components/icons';
import { BookingActions } from '@/components/BookingActions';
import { BookingCalendar } from '@/components/BookingCalendar';

export const metadata: Metadata = {
  title: 'קביעת תור · שירלי ימין | Shirley Yamin',
  description: 'קביעת תור לקליניקה של שירלי ימין: שיחת אבחון אישית, טלפון, וואטסאפ וליווי אחד-על-אחד.',
};

export default function BookingPage() {
  return (
    <SiteFrame>
      <section className="section page-hero" aria-labelledby="bookingPageTitle">
        <div className="shell">
          <p className="eyebrow">קביעת תור</p>
          <h1 id="bookingPageTitle" className="page-hero__title">מתחילים בשיחה.</h1>
          <p className="page-hero__lead">
            לפני שבוחרים טיפול, מקשיבים. השיחה הראשונה היא שיחת אבחון אישית —
            עליה נבנה הפרוטוקול, התדירות והשגרת הבית.
          </p>
          <Suspense
            fallback={
              <div className="page-hero__actions">
                <a className="btn btn--wa btn--lg" href="https://wa.me/972544410760?text=היי%20שירלי,%20אשמח%20לקבוע%20תור%20לאבחון." target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /><span>תור בוואטסאפ</span>
                </a>
                <a className="btn btn--outline btn--lg" href="tel:0544410760">
                  <Phone size={17} aria-hidden="true" /><span dir="ltr">054-441-0760</span>
                </a>
              </div>
            }
          >
            <BookingActions />
          </Suspense>
        </div>
      </section>

      <section
        className="section booking-calendar-section"
        id="booking-calendar"
        aria-labelledby="bookingCalendarTitle"
      >
        <div className="shell">
          <div className="booking-calendar-head">
            <p className="eyebrow">יומן תורים</p>
            <h2 id="bookingCalendarTitle">
              בוחרים יום ושעה, <em>שולחים לשירלי.</em>
            </h2>
            <p className="booking-calendar-head__lead">
              בוחרים מועד נוח בלוח ומשאירים בקשה בוואטסאפ. שירלי בודקת את היומן וחוזרת
              אליכם לאישור הפנויות — התור מאושר רק לאחר תשובתה.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="booking-calendar booking-calendar--loading" aria-hidden="true" />
            }
          >
            <BookingCalendar />
          </Suspense>
        </div>
      </section>

      <section className="section" aria-labelledby="bookingStepsTitle">
        <div className="shell">
          <h2 id="bookingStepsTitle" className="visually-hidden">מה קורה אחרי שקובעים תור</h2>
          <div className="value-grid">
            <div className="value-card">
              <span className="value-card__num">01</span>
              <h3>שיחת אבחון</h3>
              <p>מספרים על העור, על מה מפריע ועל מה שכבר ניסיתם. בלי ז׳רגון — בשפה ברורה.</p>
            </div>
            <div className="value-card">
              <span className="value-card__num">02</span>
              <h3>פרוטוקול אישי</h3>
              <p>נבחר טיפול, חומרים וריכוזים שמתאימים לעור, ולתדירות שמתאימה ללו״ז.</p>
            </div>
            <div className="value-card">
              <span className="value-card__num">03</span>
              <h3>ליווי אחרי הטיפול</h3>
              <p>מעקב אחרי התגובה, התאמות, והדרכה לשגרת בית שמשמרת את התוצאה.</p>
            </div>
          </div>
          <div className="section-footer">
            <p>התורים נקבעים בתיאום אישי. אפשר לחזור אליי בטלפון או בוואטסאפ.</p>
            <Link className="link-arrow" href="/contact"><ArrowLeft size={16} aria-hidden="true" /><span>לפרטי הקליניקה</span></Link>
          </div>
        </div>
      </section>

      <CTA />
    </SiteFrame>
  );
}
