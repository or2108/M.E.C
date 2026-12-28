'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

const CARDS = [
  {
    kicker: 'טיפולי פנים',
    title: 'חידוש העור ורעננות',
    desc: 'פרוטוקול קליני מותאם אישית לשיקום העור, הפחתת קווים דקים והחזרת הזוהר הטבעי — באבחון מדויק של שירלי ימין.',
    src: '/img/facial.svg',
    alt: 'טיפול פנים קליני — סרום וחידוש עור',
  },
  {
    kicker: 'אמנות הציפורניים',
    title: 'ג׳ל פוליש ומניקור רפואי',
    desc: 'עיצוב ציפורניים ברמה אסתטית גבוהה עם דגש על בריאות הציפורן והעור הסובב, בחומרים פרא-רפואיים מובילים.',
    src: '/img/manicure.svg',
    alt: 'מניקור רפואי וג׳ל פוליש',
  },
  {
    kicker: 'קוסמטיקה רפואית',
    title: 'פרוטוקולים קליניים',
    desc: 'אבחון עור מיקרוסקופי, טיפולי אקנה ופיגמנטציה וליווי אישי אחד-על-אחד — בלי צוות מתחלף ובלי קיצורי דרך.',
    src: '/img/clinical.svg',
    alt: 'קוסמטיקה רפואית — אבחון עור פרוטוקול',
  },
];

export function BizGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight, getDistance())}`,
          scrub: 1,
          anticipatePin: 1,
          pin: true,
          invalidateOnRefresh: true,
          onEnter: () => {
            document.documentElement.classList.add('is-biz-aqua');
          },
          onLeave: () => {
            document.documentElement.classList.remove('is-biz-aqua');
          },
          onEnterBack: () => {
            document.documentElement.classList.add('is-biz-aqua');
          },
          onLeaveBack: () => {
            document.documentElement.classList.remove('is-biz-aqua');
          },
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>('.biz-card', track);
      const childTweens: gsap.core.Tween[] = [];
      cards.forEach((card) => {
        const img = card.querySelector<HTMLImageElement>('.biz-card__img');
        if (!img) return;

        childTweens.push(
          gsap.to(img, {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'right 60%',
              end: 'right 40%',
              scrub: true,
            },
          }),
        );

        childTweens.push(
          gsap.to(card, {
            boxShadow:
              '0 24px 60px rgba(23, 162, 168, 0.16), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'right 55%',
              end: 'right 45%',
              scrub: true,
            },
          }),
        );
      });

      return () => {
        document.documentElement.classList.remove('is-biz-aqua');
        childTweens.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => {
      document.documentElement.classList.remove('is-biz-aqua');
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="biz-gallery relative z-20 w-full"
      aria-labelledby="bizGalleryTitle"
      role="region"
    >
      <h2 id="bizGalleryTitle" className="visually-hidden">
        תצוגת עסק אנכית — טיפולי הקליניקה
      </h2>
      <div className="biz-gallery__pin">
        <div ref={trackRef} className="biz-gallery__track">
          {CARDS.map((c) => (
            <article key={c.title} className="biz-card">
              <img
                className="biz-card__img"
                src={c.src}
                alt={c.alt}
                decoding="async"
                loading="eager"
              />
              <div className="biz-card__body">
                <span className="biz-card__kicker">{c.kicker}</span>
                <h3 className="biz-card__title">{c.title}</h3>
                <p className="biz-card__desc">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
