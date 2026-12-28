'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { treatmentCategories } from '@/data/treatments';

export function Treatments() {
  return (
    <div className="section" id="treatments" aria-labelledby="treatTitle" role="region">
      <div className="shell">
        <div className="section-header">
          <div>
            <p className="eyebrow">תפריט הטיפולים</p>
            <h2 id="treatTitle">חמש קטגוריות.<br />אבחון אחד שמתאים.</h2>
          </div>
          <p className="section-header__note">
            אין "טיפול סטנדרטי". יש מה שהעור שלך צריך עכשיו — ולכן כל מסלול מתחיל
            בשיחה ובבדיקה בקליניקה.
          </p>
        </div>

        {/* Editorial ledger — rows expand on hover / focus, no boxed cards. */}
        <div className="treatment-rows">
          {treatmentCategories.map((category) => (
            <section
              key={category.id}
              className="treatment-group"
              aria-labelledby={`treatment-category-${category.id}`}
            >
              <h3 id={`treatment-category-${category.id}`} className="treatment-group__title">
                {category.title}
              </h3>
              {category.items.map((t) => (
                <Link key={t.id} href={`/booking?service=${t.id}`} className="treatment-row">
                  <span className="treatment-row__head">
                    <span className="treatment-row__num">{t.num}</span>
                    <span className="treatment-row__names">
                      <span className="treatment-row__name">{t.name}</span>
                    </span>
                    <span className="treatment-row__price treatment-row__price--text">בתיאום אישי</span>
                    <span className="treatment-row__arrow" aria-hidden="true">
                      <ArrowLeft size={18} />
                    </span>
                  </span>
                  <span className="treatment-row__body">
                    <span className="treatment-row__desc">
                      <span className="treatment-row__desc-text">{t.desc}</span>
                      {t.subItems && t.subItems.length > 0 && (
                        <span className="treatment-row__sublist">
                          {t.subItems.map((sub) => (
                            <span key={sub.title} className="treatment-row__subitem">
                              <strong>{sub.title}:</strong> {sub.desc}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  </span>
                </Link>
              ))}
            </section>
          ))}
        </div>

        <div className="section-footer">
          <p>מחיר הטיפול נקבע לאחר אבחון אישי בקליניקה.</p>
          <Link className="link-arrow" href="/treatments"><ArrowLeft size={16} aria-hidden="true" /><span>לכל פרטי הטיפולים</span></Link>
        </div>
      </div>
    </div>
  );
}
