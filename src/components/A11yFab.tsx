'use client';

import { useState } from 'react';
import { Circle, X } from 'lucide-react';

export function A11yFab() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="a11y-fab"
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="פתיחת תפריט נגישות"
        aria-haspopup="dialog"
      >
        <Circle size={24} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="a11y" id="a11yPanel" aria-hidden="false">
          <div className="a11y__veil" onClick={() => setIsOpen(false)} />
          <div className="a11y__panel" role="dialog" aria-modal="true" aria-labelledby="a11yTitle">
            <div className="a11y__head">
              <h2 id="a11yTitle">התאמות נגישות</h2>
              <button className="icon-btn" type="button" onClick={() => setIsOpen(false)} aria-label="סגירה">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="a11y__font" role="group" aria-label="גודל טקסט">
              <span className="meta-label" style={{ marginInlineEnd: '6px' }}>גודל טקסט</span>
              <button type="button" data-a11y-font="100" aria-pressed="true">רגיל</button>
              <button type="button" data-a11y-font="112" aria-pressed="false">מוגדל</button>
              <button type="button" data-a11y-font="125" aria-pressed="false">גדול</button>
            </div>
            <div className="a11y__grid">
              <button className="a11y__opt" type="button" data-a11y-toggle="contrast" aria-pressed="false"><span>ניגודיות גבוהה</span><Circle size={18} aria-hidden="true" /></button>
              <button className="a11y__opt" type="button" data-a11y-toggle="grayscale" aria-pressed="false"><span>גווני אפור</span><Circle size={18} aria-hidden="true" /></button>
              <button className="a11y__opt" type="button" data-a11y-toggle="links" aria-pressed="false"><span>הדגשת קישורים</span><Circle size={18} aria-hidden="true" /></button>
              <button className="a11y__opt" type="button" data-a11y-toggle="readable" aria-pressed="false"><span>גופן קריא</span><Circle size={18} aria-hidden="true" /></button>
            </div>
            <p className="a11y__note">ההגדרות נשמרות בדפדפן שלך ומחילות על כל עמודי האתר. נתקלת בבעיית נגישות? כתבי לי בוואטסאפ ואטפל בזה אישית.</p>
            <button type="button" className="a11y__reset" data-a11y-reset>איפוס הגדרות</button>
          </div>
        </div>
      )}
    </>
  );
}