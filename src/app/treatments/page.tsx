import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteFrame } from '@/components/SiteFrame';
import { Treatments } from '@/components/Treatments';
import { Protocol } from '@/components/Protocol';
import { CTA } from '@/components/CTA';

export const metadata: Metadata = {
  title: 'טיפולים · שירלי ימין | Shirley Yamin',
  description: 'תפריט הטיפולים של שירלי ימין: ציפורניים, איפור קבוע, הסרת שיער בשעווה, טיפולי פנים בהתאמה אישית ופדיקור וטיפוח כף הרגל.',
};

export default function TreatmentsPage() {
  return (
    <SiteFrame>
      <section className="section page-hero" aria-labelledby="treatmentsPageTitle">
        <div className="shell">
          <p className="eyebrow">תפריט הטיפולים</p>
          <h1 id="treatmentsPageTitle" className="page-hero__title">טיפול אחד. אבחון מדויק. תוצאה שנשארת.</h1>
          <p className="page-hero__lead">
            כל מסלול מתחיל בשיחה ובבדיקה בקליניקה. אחר כך נבנה פרוטוקול אישי —
            עם חומרים, ריכוזים ותדירות שמתאימים לעור שלך.
          </p>
          <div className="page-hero__actions">
            <Link className="btn btn--primary btn--lg" href="/booking">
              <ArrowLeft size={18} className="btn__arrow" aria-hidden="true" /><span>לקביעת תור</span>
            </Link>
            <Link className="btn btn--outline btn--lg" href="/pricing">
              <span>למחירון המלא</span>
            </Link>
          </div>
        </div>
      </section>

      <Treatments />
      <Protocol />
      <CTA />
    </SiteFrame>
  );
}
