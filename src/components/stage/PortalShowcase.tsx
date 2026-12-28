import { ArrowLeft } from 'lucide-react';
import { PortalCard } from './PortalCard';
import { PortalLink } from './PortalLink';

const HIGHLIGHTS = [
  { tag: 'NAILS', name: 'ציפורניים' },
  { tag: 'PODIATRY', name: 'פדיקור וטיפוח כף הרגל' },
  { tag: 'FACIALS', name: 'טיפולי פנים בהתאמה אישית' },
];

/**
 * The one place on the home page where the frosted portal card appears: a live
 * refraction of the stage bottle, linked through the iris transition to /treatments.
 */
export function PortalShowcase() {
  return (
    <div className="section portal-showcase" id="portal" aria-labelledby="portalTitle">
      <div className="shell">
        <div className="portal-showcase__head">
          <p className="eyebrow">מעבר מהיר</p>
          <h2 id="portalTitle">מהקליניקה לטיפולים.</h2>
          <p className="portal-showcase__note">
            חמש קטגוריות טיפול שנבחרו אחד-אחד. לחיצה על הכרטיס עוברת לטיפולים דרך מעבר זכוכית.
          </p>
        </div>

        <PortalLink
          href="/treatments"
          className="portal-showcase__link"
          aria-label="מעבר לעולם הטיפולים"
        >
          <PortalCard label="כרטיס מעבר לטיפולים">
            <span className="portal-card__index">05 · TREATMENTS</span>
            <span className="portal-card__title">הטיפולים</span>
            <span className="portal-card__latin">Selected by Shirley</span>

            <span className="portal-card__list">
              {HIGHLIGHTS.map((item) => (
                <span key={item.tag} className="portal-card__row">
                  <span className="portal-card__brand" dir="ltr">
                    {item.tag}
                  </span>
                  <span className="portal-card__name">{item.name}</span>
                  <span className="portal-card__price">בתיאום אישי</span>
                </span>
              ))}
            </span>

            <span className="portal-card__cta">
              <span>לכל הטיפולים</span>
              <ArrowLeft size={18} aria-hidden="true" />
            </span>
          </PortalCard>
        </PortalLink>
      </div>
    </div>
  );
}
