import type { Metadata } from 'next';
import { SiteFrame } from '@/components/SiteFrame';
import { Visit } from '@/components/Visit';
import { CTA } from '@/components/CTA';

export const metadata: Metadata = {
  title: 'צור קשר · שירלי ימין | Shirley Yamin',
  description: 'שדרות מנחם בגין 56, כפר יונה. שעות פעילות, טלפון, וואטסאפ ומפת הגעה לקליניקה של שירלי ימין.',
};

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className="section page-hero" aria-labelledby="contactPageTitle">
        <div className="shell">
          <p className="eyebrow">צור קשר</p>
          <h1 id="contactPageTitle" className="page-hero__title">הקליניקה בכפר יונה.</h1>
          <p className="page-hero__lead">
            קליניקה פרטית, שקטה ובתיאום מראש. אפשר לחייג, לשלוח הודעת וואטסאפ
            או לתאם פגישה ישירות.
          </p>
        </div>
      </section>

      <Visit />
      <CTA />
    </SiteFrame>
  );
}