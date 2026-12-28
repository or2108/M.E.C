import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="heroTitle" role="region">
      <div className="hero__inner shell">
        <p className="hero__eyebrow">
          <b dir="ltr">Shirley Cosmetic</b>
          <span className="hero__eyebrow-rule" aria-hidden="true"></span>
          <span>קוסמטיקה רפואית · כפר יונה</span>
        </p>

        <h1 id="heroTitle" className="hero__title">
          <span className="block">קוסמטיקה רפואית</span>
          <span className="block">בהתאמה אישית</span>
          <span className="block hero__title-accent">מלאה.</span>
        </h1>

        <p className="hero__lead">
          קוסמטיקה רפואית בהתאמה אישית — אבחון מדויק וטיפול אחד-על-אחד על ידי שירלי ימין, כפר יונה.
        </p>

        <div className="hero__actions">
          <Link className="btn btn--primary btn--lg" href="/booking">
            <ArrowLeft size={18} className="btn__arrow" aria-hidden="true" />
            <span>לקביעת תור</span>
          </Link>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>גללו</span>
          <span className="hero__scroll-line"></span>
        </div>
      </div>

      <div className="hero__facts shell">
        <div className="hero__fact">
          <b>20+</b>
          <span>שנות ניסיון בקליניקה פרטית</span>
        </div>
        <div className="hero__fact">
          <b>4.8</b>
          <span>דירוג Google מתוך 5 כוכבים</span>
        </div>
        <div className="hero__fact">
          <b>35</b>
          <span>ביקורות מאומתות בפרופיל העסקי</span>
        </div>
      </div>
    </section>
  );
}
