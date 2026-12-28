'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { PortalLink } from '@/components/stage/PortalLink';
import { stageBus } from '@/components/three/stageBus';

const PORTALS = [
  {
    num: '01',
    tag: 'טיפולי פנים מתקדמים',
    title: 'עולם הטיפולים',
    desc: 'פרוטוקולים קליניים מותאמים אישית, חידוש העור, אנטי-אייג׳ינג וטיפולי זוהר מבוססי מדע. כל טיפול נבנה סביב מצב העור המדויק שלך.',
    pills: ['אבחון עור מיקרוסקופי', 'חידוש ואנטי-אייג׳ינג', 'ציפורניים, איפור קבוע ושעווה'],
    cta: 'לעולם הטיפולים',
    href: '/treatments',
  },
  {
    num: '02',
    tag: 'הגישה הקלינית',
    title: 'הקליניקה והפילוסופיה',
    desc: 'מעל 20 שנות ניסיון באבחון עור מדויק, ליווי אישי אחד-על-אחד עם שירלי ימין וטכנולוגיות מתקדמות — בלי צוות מתחלף ובלי קיצורי דרך.',
    pills: ['20+ שנות ניסיון', 'טיפול אחד-על-אחד', 'ליווי מתמשך'],
    cta: 'להכיר את שירלי',
    href: '/about',
  },
  {
    num: '03',
    tag: 'שקיפות מלאה',
    title: 'מחירון טיפולים',
    desc: 'פירוט ברור ושקוף של כל הטיפולים בקליניקה והתכשירים הנבחרים. ההתאמה המדויקת של ריכוזים ותדירות נקבעת לאחר אבחון אישי.',
    pills: ['מחירי התחלה שקופים', 'סדרות וטיפולי שיקום', 'ייעוץ לפני התחלה'],
    cta: 'למחירון המלא',
    href: '/pricing',
  },
  {
    num: '04',
    tag: 'פגישה אישית',
    title: 'אבחון וקביעת תור',
    desc: 'תיאום פגישת ייעוץ ואבחון עור ראשוני להתאמת תוכנית טיפול מדויקת עבורך, בזמינות אישית בטלפון או בוואטסאפ.',
    pills: ['שיחת אבחון ראשונית', 'בניית פרוטוקול אישי', 'תיאום מהיר בוואטסאפ'],
    cta: 'לקביעת תור',
    href: '/booking',
  },
  {
    num: '05',
    tag: 'כפר יונה',
    title: 'יצירת קשר',
    desc: 'שדרות מנחם בגין 56, כפר יונה · קליניקה פרטית ושקטה בתיאום מראש. זמינות אישית בוואטסאפ ובטלפון 054-441-0760.',
    pills: ['שדרות מנחם בגין 56', 'א׳–ה׳ 09:00–19:00', 'ו׳ 09:00–13:00'],
    cta: 'לדרכי הגעה וקשר',
    href: '/contact',
  },
];

export function PortalTrack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      // In RTL flex layout, panel 01 sits at the right edge (0px) and panels 02..06
      // extend leftwards (-X). Translating +X slides through panels 01 -> 06 smoothly.
      const tween = gsap.to(track, {
        x: () => getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight, getDistance())}`,
          scrub: 1.1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            stageBus.portalActive = self.isActive;
          },
          onUpdate: (self) => {
            stageBus.portalProgress = self.progress;
            setProgress(self.progress);
            const idx = Math.min(
              PORTALS.length - 1,
              Math.max(0, Math.round(self.progress * (PORTALS.length - 1))),
            );
            setActiveIndex(idx);
          },
        },
      });

      // Per-panel entrance & spatial parallax choreography synced to horizontal progress
      const panels = gsap.utils.toArray<HTMLElement>('.portal-card', track);
      const childTriggers: gsap.core.Tween[] = [];

      panels.forEach((panel, i) => {
        const card = panel.querySelector<HTMLElement>('.portal-glass-card');
        const num = panel.querySelector<HTMLElement>('.portal-chapter-num');

        if (card && i > 0) {
          childTriggers.push(
            gsap.fromTo(
              card,
              { y: 26, opacity: 0.35, scale: 0.97 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: 'right 92%',
                  end: 'right 25%',
                  scrub: true,
                },
              },
            ),
          );
        }

        if (num) {
          childTriggers.push(
            gsap.fromTo(
              num,
              { x: -36 },
              {
                x: 36,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: 'right left',
                  end: 'left right',
                  scrub: true,
                },
              },
            ),
          );
        }
      });

      return () => {
        stageBus.portalActive = false;
        stageBus.portalProgress = 0;
        childTriggers.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portal-track"
      className="portal-section relative z-20 w-full bg-transparent overflow-hidden lg:h-[100vh]"
      aria-labelledby="portal-section-title"
      dir="rtl"
    >
      <h2 id="portal-section-title" className="visually-hidden">
        עולמות הקליניקה — ניווט פרקים
      </h2>

      {/* Desktop pinned chapter progress bar & counter */}
      <div className="hidden lg:flex items-center justify-between gap-6 absolute top-24 inset-x-0 z-30 px-[var(--gutter)] pointer-events-none">
        <div className="inline-flex items-center gap-3 rounded-full bg-white/85 backdrop-blur-md border border-[#17A2A8]/25 px-4 py-2 text-xs font-medium text-charcoal shadow-sh-xs">
          <span className="text-[#17A2A8] font-semibold tabular-nums" dir="ltr">
            {String(activeIndex + 1).padStart(2, '0')} / {String(PORTALS.length).padStart(2, '0')}
          </span>
          <span className="h-3 w-px bg-[#17A2A8]/25" aria-hidden="true" />
          <span>{PORTALS[activeIndex]?.title}</span>
        </div>

        <div className="w-40 h-1 rounded-full bg-[#17A2A8]/15 overflow-hidden">
          <div
            className="h-full bg-[#17A2A8] origin-right transition-transform duration-150"
            style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex flex-row items-stretch bg-transparent overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none will-change-transform lg:h-[100vh]"
      >
        {PORTALS.map((portal) => (
          <article
            key={portal.href}
            className="portal-card flex-shrink-0 w-screen min-w-[100vw] min-h-[85vh] lg:h-[100vh] snap-center bg-transparent flex items-center justify-start px-5 sm:px-10 lg:px-[var(--gutter)] py-16 lg:py-24"
          >
            <div className="portal-glass-card w-full lg:w-[44vw] lg:max-w-[580px] rounded-[28px] bg-white/80 backdrop-blur-md border border-[#17A2A8]/15 shadow-sh-sm p-7 sm:p-10 lg:p-12">
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs sm:text-sm font-medium text-[#17A2A8]">
                  {portal.tag}
                </span>
                <span
                  className="portal-chapter-num font-latin text-4xl sm:text-5xl font-normal text-[#17A2A8]/30 leading-none select-none will-change-transform"
                  dir="ltr"
                  aria-hidden="true"
                >
                  {portal.num}
                </span>
              </div>

              <h3 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.1] font-medium text-charcoal">
                {portal.title}
              </h3>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate max-w-2xl">
                {portal.desc}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {portal.pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center rounded-full border border-[#17A2A8]/25 bg-[#F0F9FA]/85 px-4 py-1.5 text-xs sm:text-sm font-medium text-charcoal"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="mt-9 pt-6 border-t border-[#17A2A8]/15 flex items-center justify-between gap-4 flex-wrap">
                <PortalLink
                  href={portal.href}
                  className="portal-link inline-flex items-center gap-3 bg-[#17A2A8] text-white px-7 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 hover:bg-[#138a8f] shadow-sh-teal"
                >
                  <span>{portal.cta}</span>
                  <ArrowLeft size={18} aria-hidden="true" />
                </PortalLink>

                <span className="text-xs text-slate/80 hidden lg:inline">
                  גללו להמשך המסלולים ←
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
