import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';

interface FamilyCardProps {
  heading: string;
  parents: [string, string];
  frameSrc: string;
  iconSrc: string;
  dividerSrc: string;
  roseSrc: string;
  rosePosition: 'left' | 'right';
  cardClass: string;
}

function FamilyCard({
  heading,
  parents,
  frameSrc,
  iconSrc,
  dividerSrc,
  roseSrc,
  rosePosition,
  cardClass,
}: FamilyCardProps) {
  return (
    <article className={`${cardClass} relative mx-auto w-full max-w-[330px] sm:max-w-[370px]`}>
      <img
        src={frameSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="h-auto w-full select-none drop-shadow-md"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-4 text-center">
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-auto w-10 select-none sm:w-11"
        />

        <h3 className="font-serif-cardo mt-1 text-xs font-semibold tracking-[0.22em] text-[#66080b] uppercase sm:text-sm">
          {heading}
        </h3>

        <img
          src={dividerSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="my-2 h-auto w-28 select-none"
        />

        <p className="font-serif-cardo text-base leading-snug text-[#37180d] sm:text-lg">
          {parents[0]}
        </p>
        <p className="font-serif-cardo mt-0.5 text-base leading-snug text-[#37180d] sm:text-lg">
          {parents[1]}
        </p>
      </div>

      {/* Corner rose cluster */}
      <img
        src={roseSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`pointer-events-none absolute -bottom-3 z-10 h-auto w-24 select-none sm:w-28 ${
          rosePosition === 'left' ? '-left-4' : '-right-4'
        }`}
      />
    </article>
  );
}

export function FamiliesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.families-header > *', {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.families-header',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 1.0,
          },
        });

        gsap.from('.family-card-groom', {
          opacity: 0,
          x: -96,
          y: 30,
          rotation: -4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.family-card-groom',
            start: 'top 94%',
            end: 'top 54%',
            scrub: 1.05,
          },
        });

        gsap.from('.family-card-bride', {
          opacity: 0,
          x: 96,
          y: 30,
          rotation: 4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.family-card-bride',
            start: 'top 94%',
            end: 'top 54%',
            scrub: 1.05,
          },
        });

        gsap.from('.families-blessing', {
          opacity: 0,
          y: 28,
          scale: 0.94,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.families-blessing',
            start: 'top 96%',
            end: 'top 68%',
            scrub: 1.0,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="families"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] py-12 sm:py-16 lg:py-24"
    >
      {/* Subtle watercolor clouds */}
      <img
        src="/assets/canva/MAFGm1ghzso.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute -top-6 -left-16 z-0 w-44 opacity-40 select-none sm:w-60"
      />
      <img
        src="/assets/canva/MAFGm1ghzso.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute right-0 -bottom-6 z-0 w-44 opacity-40 select-none sm:w-60"
      />

      <div className="relative z-10 mx-auto max-w-[430px] px-5 text-center md:max-w-[820px] lg:max-w-[1040px]">
        <div
          className="families-header flex flex-col items-center"
          style={{ perspective: '900px' }}
        >
          <FlourishDivider src="/assets/canva/MAHb1Qs4-Fg.png" widthClass="w-40 sm:w-48" />

          <p className="font-serif-cardo mt-3 text-xs tracking-[0.26em] text-[#37180d] uppercase sm:text-sm">
            With Love
          </p>

          <img
            src="/assets/canva/MAHb1RsiiRk.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mt-1.5 h-auto w-36 select-none"
          />

          <h2 className="mt-3 flex flex-wrap items-baseline justify-center gap-2">
            <span className="font-serif-cardo text-3xl text-[#37180d] sm:text-4xl md:text-5xl">
              The
            </span>
            <span className="font-script-vibes text-5xl text-[#66080b] sm:text-6xl">
              Families
            </span>
          </h2>

          <FlourishDivider
            src="/assets/canva/MAHb1fdowaM.png"
            className="mt-2"
            widthClass="w-40 sm:w-48"
          />
        </div>

        {/* 1-col on mobile (360-430), 2-col on tablet & desktop */}
        <div className="families-grid mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-2 md:gap-8 lg:gap-12">
          <FamilyCard
            heading="Groom’s Family"
            parents={['Mr. Ashok A Goudar', 'Mrs. Jayashree Ashok']}
            frameSrc="/assets/canva/MAHb1Rvz6zs.png"
            iconSrc="/assets/canva/MAHb1QplHuM.png"
            dividerSrc="/assets/canva/MAHb1T4tyUE.png"
            roseSrc="/assets/canva/MAHb1V7569A.png"
            rosePosition="left"
            cardClass="family-card-groom"
          />

          <FamilyCard
            heading="Bride’s Family"
            parents={['Mr. B G Shivakumar', 'Mrs. Lakshmi Shivakumar']}
            frameSrc="/assets/canva/MAHb1b7wBJc.png"
            iconSrc="/assets/canva/MAHb1bPVKM0.png"
            dividerSrc="/assets/canva/MAHb1WvSZsA.png"
            roseSrc="/assets/canva/MAHb1ZHC_Gs.png"
            rosePosition="right"
            cardClass="family-card-bride"
          />
        </div>

        <p className="families-blessing font-serif-cardo mt-12 text-lg italic text-[#66080b] sm:text-xl">
          Awaiting your Gracious Presence.
        </p>

        <FlourishDivider
          src="/assets/canva/MAHb1e2VQfE.png"
          className="mt-4"
          widthClass="w-44 sm:w-52"
        />
      </div>
    </section>
  );
}
