'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { products } from '@/data/products';

export function Products() {
  return (
    <div className="section" id="products" aria-labelledby="productsTitle" role="region">
      <div className="shell">
        <div className="section-header">
          <div>
            <p className="eyebrow">מהקליניקה הביתה</p>
            <h2 id="productsTitle">המוצרים שאני<br />בוחרת בעצמי.</h2>
          </div>
          <p className="section-header__note">
            נבחרים בזהירות: כל תכשיר עובר אצלי שימוש אישי בקליניקה לפני שהוא מגיע למדף.
            זו הסיבה שהם פה — ולא משהו אחר.
          </p>
        </div>

        {/* Typographic specimen cards — brand, name, volume, price. No photos. */}
        <div className="product-grid">
          {products.map((p, i) => (
            <Link key={p.id} href={`/product/${p.id}`} className="product-card">
              <span className="product-card__index">{String(i + 1).padStart(2, '0')}</span>
              <span className="product-card__brand">{p.brand}</span>
              <span className="product-card__name">{p.name}</span>
              <span className="product-card__vol">{p.vol}</span>
              <span className="product-card__foot">
                <span className="product-card__price">{p.price}</span>
                <span className="product-card__cta">
                  למוצר
                  <ArrowLeft size={15} aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="section-footer">
          <p>אותם תכשירים פרא-רפואיים שאני עובדת איתם בקליניקה — לאותו עור, גם בבית.</p>
          <Link className="btn btn--outline" href="/shop"><ArrowLeft size={16} className="btn__arrow" aria-hidden="true" /><span>לכל המוצרים בחנות</span></Link>
        </div>
      </div>
    </div>
  );
}
