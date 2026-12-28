import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteFrame } from '@/components/SiteFrame';
import { CTA } from '@/components/CTA';
import { treatments } from '@/data/treatments';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'מחירון · שירלי ימין | Sherly Yamin',
  description: 'מחירון הטיפולים והמוצרים הנבחרים של שירלי ימין. מחיר הטיפול הסופי נקבע לאחר אבחון אישי.',
};

export default function PricingPage() {
  return (
    <SiteFrame>
      <section className="section page-hero" aria-labelledby="pricingTitle">
        <div className="shell">
          <p className="eyebrow">מחירון</p>
          <h1 id="pricingTitle" className="page-hero__title">שקיפות לפני טיפול.</h1>
          <p className="page-hero__lead">
            מחיר הטיפול נקבע אחרי אבחון אישי בקליניקה, בהתאם לצורך ולמסלול המתאים.
            מחירי המוצרים באתר הם מחירי התחלה.
          </p>
          <div className="page-hero__actions">
            <Link className="btn btn--primary btn--lg" href="/booking">
              <ArrowLeft size={18} className="btn__arrow" aria-hidden="true" /><span>לקביעת תור</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="priceListsTitle">
        <div className="shell">
          <h2 id="priceListsTitle" className="visually-hidden">רשימות מחירים</h2>
          <div className="pricing-grid">
            <div className="price-panel">
              <h3>טיפולים בקליניקה</h3>
              <div className="price-list">
                {treatments.map((t) => (
                  <div key={t.id} className="price-row">
                    <div>
                      <div className="price-row__name">{t.name}</div>
                      <div className="price-row__meta">{t.category}</div>
                    </div>
                    <div className="price-row__price price-row__price--text">בתיאום אישי</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="price-panel">
              <h3>מוצרים נבחרים מהקליניקה</h3>
              <div className="price-list">
                {products.map((p) => (
                  <div key={p.id} className="price-row">
                    <div>
                      <div className="price-row__name">{p.name}</div>
                      <div className="price-row__meta">{p.brand} · {p.vol}</div>
                    </div>
                    <div className="price-row__price">{p.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </SiteFrame>
  );
}
