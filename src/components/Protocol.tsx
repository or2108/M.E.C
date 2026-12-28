'use client';

import { useState } from 'react';

const steps = [
  { num: '01', label: 'אבחון', cap: 'Diagnosis', title: 'אבחון קליני', desc: 'מצב העור, היסטוריה רפואית, תרופות ושגרת טיפוח — לפני שבוחרים טיפול. הבנה מלאה לפני נגיעה.' },
  { num: '02', label: 'פרוטוקול', cap: 'Protocol', title: 'פרוטוקול אישי', desc: 'בחירת החומרים הפעילים, הריכוזים והתדירות שמתאימים לעור שלך — לא לתבנית שעובדת על כולם.' },
  { num: '03', label: 'ליווי', cap: 'Follow-up', title: 'ליווי שממשיך', desc: 'מעקב אחרי תגובת העור, התאמת שגרת בית והזמינות לשאלות בין מפגש למפגש. גם אחרי שהטיפול נגמר.' },
];

export function Protocol({ className }: { className?: string } = {}) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="section" id="protocol" aria-labelledby="stepsTitle" role="region">
      <div className={`shell ${className ?? ''}`}>
        <div className="section-header">
          <div>
            <p className="eyebrow">הדרך</p>
            <h2 id="stepsTitle">שלושה שלבים.<br />אפס ניחושים.</h2>
          </div>
          <p className="section-header__note">
            כל טיפול מתחיל בהקשבה וממשיך בפרוטוקול מדויק. זו הסיבה שהתוצאות נשארות —
            ולא חוזרות למוצא השונה בכל פעם.
          </p>
        </div>

        <div className="protocol-grid">
          <div className="protocol-visual" aria-hidden="true">
            <div className="protocol-ring">
              <span className="protocol-num" id="protoNum">{steps[activeStep].num}</span>
              <span className="protocol-label" id="protoLabel">{steps[activeStep].label}</span>
              <span className="protocol-cap" id="protoCap">{steps[activeStep].cap}</span>
            </div>
            <blockquote className="protocol-quote">
              "אני לא מטפלת בסימפטום בלבד. אני מחפשת את הסיבה, ובונה את הדרך חזרה לבריאות העור."
              <cite>שירלי ימין · קוסמטיקאית רפואית</cite>
            </blockquote>
          </div>

          <div className="protocol-steps">
            {steps.map((step, i) => (
              <article
                key={step.num}
                className={`protocol-step ${i === activeStep ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveStep(i)}
                onClick={() => setActiveStep(i)}
                data-step={i + 1}
                data-num={step.num}
                data-label={step.label}
                data-cap={step.cap}
              >
                <div className="protocol-step__k">
                  <span>שלב {step.num}</span>
                  <span className="bar" aria-hidden="true"></span>
                  <span>{step.cap}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
