import Link from 'next/link';
import { ArrowLeft, ExternalLink, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons';

export function Visit() {
  return (
    <div className="section" id="visit" aria-labelledby="visitTitle" role="region">
      <div className="shell">
        <div className="visit-grid">
          <div className="visit-body">
            <p className="eyebrow">הקליניקה</p>
            <h2 id="visitTitle">הקליניקה<br /><em>בכפר יונה.</em></h2>

            <a className="visit-phone" href="tel:0544410760">
              054-441-0760 <span>שיחה ישירה</span>
            </a>

            <dl className="visit-hours">
              <div>
                <dt>א׳–ה׳</dt><dd dir="ltr">09:00–19:00</dd>
              </div>
              <div>
                <dt>ו׳</dt><dd>סגור</dd>
              </div>
              <div>
                <dt>שבת</dt><dd>סגור</dd>
              </div>
            </dl>

            <p className="visit-address">
              <MapPin size={19} aria-hidden="true" />
              <span>שדרות מנחם בגין 56, כפר יונה
                <small>קליניקה פרטית · בתיאום מראש</small>
              </span>
            </p>

            <div className="visit-actions">
              <Link className="btn btn--primary magnetic" href="/booking">
                <ArrowLeft size={17} className="btn__arrow" aria-hidden="true" /><span>לקביעת תור</span>
              </Link>
              <a className="visit-wa" href="https://wa.me/972544410760?text=היי%20שירלי,%20הגעתי%20דרך%20האתר%20ואשמח%20לייעוץ%20אישי." target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={19} /><span>או שיחה בוואטסאפ</span>
              </a>
            </div>
          </div>

          <div className="visit-map">
            <iframe
              src="https://www.google.com/maps?q=%D7%A9%D7%93%D7%A8%D7%95%D7%AA%20%D7%9E%D7%A0%D7%97%D7%9D%20%D7%91%D7%92%D7%99%D7%9F%2056%2C%20%D7%9B%D7%A4%D7%A8%20%D7%99%D7%95%D7%A0%D7%94&output=embed"
              title="מפת הגעה — שדרות מנחם בגין 56, כפר יונה"
              loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <div className="visit-map__bar">
              <span className="visit-map__tag"><MapPin size={16} aria-hidden="true" />שדרות מנחם בגין 56 · כפר יונה</span>
              <a className="visit-map__cta" href="https://www.google.com/maps/search/?api=1&query=%D7%A9%D7%93%D7%A8%D7%95%D7%AA%20%D7%9E%D7%A0%D7%97%D7%9D%20%D7%91%D7%92%D7%99%D7%9F%2056%2C%20%D7%9B%D7%A4%D7%A8%20%D7%99%D7%95%D7%A0%D7%94" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} aria-hidden="true" /><span>פתיחה במפות</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
