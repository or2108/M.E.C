'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function Manifesto({ className }: { className?: string } = {}) {
  return (
    <div className="section" id="manifesto" aria-labelledby="introTitle" role="region">
      <div className={`shell ${className ?? ''}`}>
        <div className="manifesto">
          <div className="manifesto__body">
            <p className="eyebrow">הגישה</p>
            <h2 id="introTitle">עור הוא לא טרנד.<br />הוא <em>מצב.</em></h2>

            <p className="manifesto__lead">
              אני שירלי ימין, קוסמטיקאית רפואית — יותר מ־28 שנות עבודה של אבחון מדויק וטיפול
              אחד-על-אחד, לפי מה שהעור באמת צריך. הקמתי את הקליניקה בכפר יונה כמקום שקט
              ופרטי, בלי צוות מתחלף ובלי קיצורי דרך.
            </p>

            <div className="manifesto__sign">
              <span className="manifesto__sign-dot" aria-hidden="true">✦</span>
              <div>
                <div className="manifesto__sign-name">שירלי ימין</div>
                <div className="manifesto__sign-role">קוסמטיקאית רפואית · הקליניקה של שירלי ימין</div>
              </div>
            </div>

            <div className="manifesto__links">
              <Link className="link-arrow" href="/about"><ArrowLeft size={16} aria-hidden="true" /><span>לסיפור המקצועי המלא</span></Link>
              <Link className="link-arrow" href="/booking"><ArrowLeft size={16} aria-hidden="true" /><span>לקביעת תור</span></Link>
            </div>
          </div>

          {/* Typographic plate — replaces the portrait. Pure type, hairlines, no photo. */}
          <aside className="manifesto__plate" aria-hidden="true">
            <div className="manifesto__plate-top">
              <span className="manifesto__plate-mark">✦</span>
              <span className="manifesto__plate-cap">Medical Esthetic</span>
            </div>
            <div className="manifesto__plate-figure">28+</div>
            <div className="manifesto__plate-label">שנות<br />ניסיון</div>
            <div className="manifesto__plate-rule"></div>
            <ul className="manifesto__plate-list">
              <li>אבחון קליני</li>
              <li>פרוטוקול אישי</li>
              <li>ליווי מתמשך</li>
            </ul>
            <div className="manifesto__plate-foot">
              <span>Shirley Yamin</span>
              <span>Kfar Yona · IL</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
