import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteFrame } from '@/components/SiteFrame';
import { Products } from '@/components/Products';
import { ShopViewerSection } from '@/components/stage/ShopViewerSection';
import { CTA } from '@/components/CTA';

export const metadata: Metadata = {
  title: 'חנות · שירלי ימין | Sherly Yamin',
  description: 'מוצרים פרא-רפואיים נבחרים מהקליניקה: Dr. Kadir, PHD ו-Pharm Foot — לאותו עור, גם בבית.',
};

export default function ShopPage() {
  return (
    <SiteFrame>
      <section className="section page-hero" aria-labelledby="shopPageTitle">
        <div className="shell">
          <p className="eyebrow">חנות</p>
          <h1 id="shopPageTitle" className="page-hero__title">אותם תכשירים. אותה השגחה.</h1>
          <p className="page-hero__lead">
            מוצרים שנבחרו מהקליניקה הביתה — לתמיכה בפרוטוקול, בשיגרת יומם ובשימור התוצאה.
            לכל מוצר מצורפת המלצה קלינית קצרה.
          </p>
          <div className="page-hero__actions">
            <Link className="btn btn--primary btn--lg" href="/booking">
              <ArrowLeft size={18} className="btn__arrow" aria-hidden="true" /><span>לקביעת ייעוץ</span>
            </Link>
          </div>
        </div>
      </section>

      <Products />
      <ShopViewerSection />
      <CTA />
    </SiteFrame>
  );
}
