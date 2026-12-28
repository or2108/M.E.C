import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteFrame } from '@/components/SiteFrame';

export const metadata: Metadata = {
  title: 'אודות · שירלי ימין | Shirley Cosmetic',
  description: 'שירלי ימין — קוסמטיקאית רפואית בכפר יונה. מעל 20 שנה של אבחון מדויק, פרוטוקולים אישיים וטיפול אחד-על-אחד.',
};

export default function AboutPage() {
  return (
    <SiteFrame>
      <section className="section page-hero" aria-labelledby="aboutTitle">
        <div className="shell">
          <p className="eyebrow">אודות</p>
          <h1 id="aboutTitle" className="page-hero__title">שירלי ימין — קוסמטיקה רפואית שמקשיבה קודם.</h1>
          <p className="page-hero__lead">
            מעל עשרים שנה של עבודה קלינית פרטית: אבחון מדויק, פרוטוקול שנבנה סביב העור,
            וליווי שלא נעצר עם סיום הטיפול.
          </p>
          <div className="page-hero__actions">
            <Link className="btn btn--primary btn--lg" href="/booking">
              <ArrowLeft size={18} className="btn__arrow" aria-hidden="true" /><span>לקביעת תור</span>
            </Link>
            <Link className="btn btn--outline btn--lg" href="/contact">
              <span>מיקום ושעות</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="aboutStoryTitle">
        <div className="shell about-grid">
          {/* Editorial credentials plate — pure type, hairlines, no photograph. */}
          <aside className="about-plate" aria-hidden="true">
            <div className="about-plate__top">
              <span className="about-plate__mark">✦</span>
              <span className="about-plate__cap">Shirley Yamin</span>
            </div>
            <div className="about-plate__figure">20+</div>
            <div className="about-plate__label">שנות<br />ניסיון קליני</div>
            <div className="about-plate__rule"></div>
            <ul className="about-plate__list">
              <li>אבחון לפני טיפול</li>
              <li>פרוטוקול אישי</li>
              <li>ליווי מתמשך</li>
              <li>אחד-על-אחד</li>
            </ul>
            <div className="about-plate__foot">
              <span dir="ltr">Shirley Cosmetic</span>
              <span dir="ltr">Kfar Yona · IL</span>
            </div>
          </aside>

          <div className="about-copy">
            <h2 id="aboutStoryTitle">העור הוא לא טרנד. הוא מצב.</h2>
            <p>
              אני שירלי ימין, קוסמטיקאית רפואית. כבר יותר מעשרים שנה אני פוגשת עור בכל מצב —
              אחרי אקנה, עם פיגמנטציה, עייף, רגיש, או סתם כזה שרוצה להיראות טוב יותר.
            </p>
            <p>
              מה שלא משתנה זה הדרך: אבחון לפני טיפול, החלטות לפי מה שהעור באמת צריך,
                וליווי אישי אחד-על-אחד. התכשירים של Dr. Kadir, PHD ו-Pharm Foot הם הכלים;
              הידע והניסיון הם ההבדל.
            </p>
            <div className="value-grid">
              <div className="value-card">
                <h3>אבחון לפני טיפול</h3>
                <p>מצב העור, היסטוריה, תרופות ושגרת טיפוח — לפני בוחרים חומר או טכניקה.</p>
              </div>
              <div className="value-card">
                <h3>פרוטוקול אישי</h3>
                <p>ריכוזים, תדירות ושילובי טיפולים שנבנים לעור שלך, לא לתבנית אחת לכולם.</p>
              </div>
              <div className="value-card">
                <h3>ליווי מתמשך</h3>
                <p>מעקב אחרי תגובה, התאמת שגרת בית וזמינות לשאלות בין מפגש למפגש.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="aboutQuoteTitle">
        <div className="shell">
          <h2 id="aboutQuoteTitle" className="visually-hidden">עקרון העבודה</h2>
          <blockquote className="quote-block">
            "אני לא מטפלת בסימפטום בלבד. אני מחפשת את הסיבה, ובונה את הדרך חזרה לבריאות העור."
            <cite>שירלי ימין · קוסמטיקאית רפואית</cite>
          </blockquote>
          <div className="page-hero__actions page-hero__actions--center">
            <Link className="btn btn--primary btn--lg" href="/treatments">
              <span>לתפריט הטיפולים</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
