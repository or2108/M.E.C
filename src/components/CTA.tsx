'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons';

export function CTA() {
  return (
    <div className="closing section" id="cta" aria-labelledby="ctaTitle" role="region">
      <div className="shell">
        <div className="closing__inner">
          <p className="eyebrow" style={{ justifyContent: 'center' }}>מתחילות כאן</p>
          <h2 id="ctaTitle">מתחילות בשיחה.<br /><em>ממשיכות מהעור.</em></h2>
          <p>ספרי לי מה מפריע לך, ונגלה יחד מה העור שלך צריך. השיחה הראשונה היא תמיד אישית.</p>
          <div className="closing__actions">
            <Link className="btn btn--primary btn--lg magnetic" href="/booking">
              <ArrowLeft size={18} className="btn__arrow" aria-hidden="true" /><span>לקביעת תור</span>
            </Link>
            <a className="btn btn--outline btn--lg magnetic" href="https://wa.me/972544410760?text=היי%20שירלי,%20הגעתי%20דרך%20האתר%20ואשמח%20לייעוץ%20אישי." target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /><span>שיחה בוואטסאפ</span>
            </a>
          </div>
          <p className="closing__meta">כפר יונה <span aria-hidden="true"></span> <bdi dir="ltr">054-441-0760</bdi> <span aria-hidden="true"></span> בתיאום מראש</p>
        </div>
      </div>
    </div>
  );
}
