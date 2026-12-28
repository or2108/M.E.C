import { ArrowLeft } from 'lucide-react';
import { PortalCard } from './PortalCard';
import { PortalLink } from './PortalLink';
import { products } from '@/data/products';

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
            חמישה פרקים שנבחרו אחד-אחד. לחיצה על הכרטיס עוברת לטיפולים דרך מעבר זכוכית.
          </p>
        </div>

        <PortalLink
          href="/treatments"
          className="portal-showcase__link"
          aria-label="מעבר לעולם הטיפולים"
        >
          <PortalCard label="כרטיס מעבר לטיפולים">
            <span className="portal-card__index">05 · THE SHELF</span>
            <span className="portal-card__title">הטיפולים</span>
            <span className="portal-card__latin">Selected by Shirley</span>

            <span className="portal-card__list">
              {products.slice(0, 3).map((product) => (
                <span key={product.id} className="portal-card__row">
                  <span className="portal-card__brand" dir="ltr">
                    {product.brand}
                  </span>
                  <span className="portal-card__name">{product.name}</span>
                  <span className="portal-card__price" dir="ltr">
                    {product.price}
                  </span>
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
