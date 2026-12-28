'use client';

import { useSearchParams } from 'next/navigation';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons';

const SERVICE_NAMES: Record<string, string> = {
  face: 'טיפול פנים קלאסי',
  pedicure: 'פדיקור רפואי משולב',
  antiaging: 'אנטי אייג׳ינג פרימיום',
  acne: 'אקנה ופיגמנטציה',
  nail: 'שיקום ציפורן חודרנית',
  eyes: 'עיניים וצוואר ממוקד',
};

export function BookingActions() {
  const searchParams = useSearchParams();
  const serviceKey = searchParams.get('service') ?? '';
  const serviceName = SERVICE_NAMES[serviceKey];

  const message = serviceName
    ? `היי שירלי, אשמח לקבוע תור עבור ${serviceName}.`
    : 'היי שירלי, אשמח לקבוע תור לאבחון.';

  const waHref = `https://wa.me/972544410760?text=${encodeURIComponent(message)}`;

  return (
    <>
      {serviceName && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#17A2A8]/30 bg-[#F0F9FA] px-4 py-1.5 text-sm font-medium text-charcoal">
          <span className="h-2 w-2 rounded-full bg-[#17A2A8]" aria-hidden="true" />
          <span>הטיפול שנבחר: {serviceName}</span>
        </p>
      )}
      <div className="page-hero__actions">
        <a className="btn btn--wa btn--lg" href={waHref} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} />
          <span>{serviceName ? `תור בוואטסאפ · ${serviceName}` : 'תור בוואטסאפ'}</span>
        </a>
        <a className="btn btn--outline btn--lg" href="tel:0544410760">
          <Phone size={17} aria-hidden="true" />
          <span dir="ltr">054-441-0760</span>
        </a>
      </div>
    </>
  );
}
