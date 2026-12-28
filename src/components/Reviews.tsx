import { ArrowLeft, Star } from 'lucide-react';

const reviews = [
  { initial: 'מ', text: 'שירלי מקצועית, יסודית ואכפתית ברמה שלא פגשתי. היא נותנת תחושה רגועה ובטוחה, יודעת בדיוק מה העור צריך ומסבירה כל שלב. הקליניקה נקייה, נעימה ומרגיעה.', meta: 'ביקורת מאומתת · Google Reviews · כפר יונה' },
  { initial: 'ר', text: 'הטיפול הכי טוב שעברתי. יחס אישי מההתחלה ועד הסוף, אבחון מדויק ותוצאות שניכרות כבר מהטיפול הראשון. שירלי לא ממהרת, מקשיבה ומטפלת מכל הלב.', meta: 'ביקורת מאומתת · Google Reviews · כפר יונה' },
  { initial: 'ת', text: 'פדיקור רפואי ברמה הגבוהה שיש. הגעתי עם בעיה מורכבת בציפורן ויצאתי עם פתרון והקלה מיידית. מקצועיות, סבלנות והקפדה על כל פרט.', meta: 'ביקורת מאומתת · Google Reviews · כפר יונה' },
];

export function Reviews() {
  return (
    <div className="section" id="reviews" aria-labelledby="reviewsTitle" role="region">
      <div className="shell">
        <div className="section-header">
          <div>
            <p className="eyebrow">מוניטין</p>
            <h2 id="reviewsTitle">מוניטין שנבנה<br />פנים אל פנים.</h2>
          </div>
          <p className="section-header__note">
            לא כרטיס ביקור מפוצץ — פשוט לקוחות שחוזרות, ומספרות על זה ב-Google.
          </p>
        </div>

        <div className="reviews-grid">
          <div className="reviews-score">
            <div className="reviews-score__figure">
              <span className="reviews-score__num" aria-label="דירוג 4.8 מתוך 5">4.8</span>
              <span className="reviews-score__of" aria-hidden="true">/ 5</span>
            </div>
            <span className="reviews-score__rule" aria-hidden="true"></span>
            <div className="reviews-score__stars" aria-hidden="true">
              <Star size={16} /><Star size={16} /><Star size={16} /><Star size={16} /><Star size={16} />
            </div>
            <p className="reviews-score__cap">דירוג ממוצע מתוך כ-35 ביקורות בפרופיל העסקי המאומת ב-Google.</p>
            <a className="reviews-score__link" href="https://www.google.com/search?q=%D7%A9%D7%99%D7%A8%D7%9C%D7%99+%D7%99%D7%9E%D7%99%D7%9F+%D7%A7%D7%95%D7%A1%D7%9E%D7%98%D7%99%D7%A7%D7%94+%D7%9B%D7%A4%D7%A8+%D7%99%D7%95%D7%A0%D7%94" target="_blank" rel="noopener noreferrer">
              <ArrowLeft size={16} aria-hidden="true" /><span>לכל הביקורות ב-Google</span>
            </a>
          </div>

          <div className="reviews-quotes stagger">
            {reviews.map((r, i) => (
              <figure key={i} className="review-quote">
                <span className="review-quote__mark" aria-hidden="true">”</span>
                <p>{r.text}</p>
                <figcaption className="review-quote__author">
                  <span className="review-quote__avatar" aria-hidden="true">{r.initial}</span>
                  <span className="review-quote__meta"><strong>ביקורת מאומתת</strong> {r.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
