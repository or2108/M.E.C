'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { treatments } from '@/data/treatments';

export function Treatments() {
  return (
    <div className="section" id="treatments" aria-labelledby="treatTitle" role="region">
      <div className="shell">
        <div className="section-header">
          <div>
            <p className="eyebrow">תפריט הטיפולים</p>
            <h2 id="treatTitle">שישה טיפולים.<br />אבחון אחד שמתאים.</h2>
          </div>
          <p className="section-header__note">
            אין "טיפול סטנדרטי". יש מה שהעור שלך צריך עכשיו — ולכן כל מסלול מתחיל
            בשיחה ובבדיקה בקליניקה.
          </p>
        </div>

        {/* Editorial ledger — rows expand on hover / focus, no boxed cards. */}
        <div className="treatment-rows">
          {treatments.map((t) => (
            <Link key={t.num} href={t.href} className="treatment-row">
              <span className="treatment-row__head">
                <span className="treatment-row__num">{t.num}</span>
                <span className="treatment-row__names">
                  <span className="treatment-row__name">{t.name}</span>
                  <span className="treatment-row__tag">{t.tag}</span>
                </span>
                <span className="treatment-row__price">
                  <small>התחלה מ־</small>
                  {t.price}
                </span>
                <span className="treatment-row__arrow" aria-hidden="true">
                  <ArrowLeft size={18} />
                </span>
              </span>
              <span className="treatment-row__body">
                <span className="treatment-row__desc">{t.desc}</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="section-footer">
          <p>המחירים באתר הם מחירי התחלה. המחיר הסופי נקבע לאחר אבחון אישי.</p>
          <Link className="link-arrow" href="/treatments"><ArrowLeft size={16} aria-hidden="true" /><span>לכל פרטי הטיפולים</span></Link>
        </div>
      </div>
    </div>
  );
}
