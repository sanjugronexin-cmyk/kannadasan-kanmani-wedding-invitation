import { weddingPhotos } from '../lib/weddingPhotos';
import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';

export function CoupleSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.couple-header > *', {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.couple-header',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 1.0,
          },
        });

        gsap.from('.couple-card-roopa', {
          opacity: 0,
          x: -96,
          y: 30,
          rotation: -4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.couple-card-roopa',
            start: 'top 94%',
            end: 'top 54%',
            scrub: 1.05,
          },
        });

        gsap.from('.couple-card-anoop', {
          opacity: 0,
          x: 96,
          y: 30,
          rotation: 4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.couple-card-anoop',
            start: 'top 94%',
            end: 'top 54%',
            scrub: 1.05,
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
      id="couple"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] py-12 sm:py-16 lg:py-24"
    >
      {/* Upright top-left & top-right corner rose clusters */}
      <img
        src="/assets/canva/MAHb0-Y4SmE.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute top-0 left-0 z-0 w-24 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%)] sm:w-32 md:w-40 lg:w-44"
      />
      <img
        src="/assets/canva/MAHb0-PIghM.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute top-0 right-0 z-0 w-24 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%)] sm:w-32 md:w-40 lg:w-44"
      />
      <img
        src="/assets/canva/MAFGm1ghzso.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute top-4 right-0 z-0 w-44 opacity-45 select-none sm:w-60"
      />
      <img
        src="/assets/canva/MAFGm1ghzso.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute bottom-16 -left-12 z-0 w-44 opacity-45 select-none sm:w-60"
      />

      <div className="relative z-10 mx-auto max-w-[430px] px-6 text-center md:max-w-[820px] lg:max-w-[1060px]">
        {/* Section Header */}
        <div
          className="couple-header flex flex-col items-center"
          style={{ perspective: '900px' }}
        >
          <FlourishDivider src="/assets/canva/MAHb00rvXH8.png" widthClass="w-48 sm:w-56" />

          <h2 className="mt-4 flex flex-wrap items-baseline justify-center gap-2.5">
            <span className="font-serif-baskerville text-2xl text-[#3f2110] sm:text-3xl md:text-4xl">
              Meet the
            </span>
            <span className="font-script-vibes text-5xl text-[#891725] sm:text-6xl">
              Couple
            </span>
          </h2>

          <p className="font-serif-editorial mt-1.5 text-base tracking-wide text-[#4b3825] sm:text-lg">
            Two hearts, one beautiful journey
          </p>

          <FlourishDivider
            src="/assets/canva/MAHb0y97Wg8.png"
            className="mt-3"
            widthClass="w-44 sm:w-52"
          />
        </div>

        {/* Couple Cards: Single column on mobile (360-430), 2-column on tablet & desktop */}
        <div className="couple-grid mt-10 grid grid-cols-1 gap-12 md:mt-14 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* Kanmani */}
          <article className="couple-card-roopa flex flex-col items-center">
            <div className="relative inline-block">
              <img
                src="/assets/canva/MAHb0xV6UY4.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute -top-3 -left-2 z-10 w-8 select-none sm:w-9"
              />
              {weddingPhotos.bride && (<img
                src={weddingPhotos.bride}
                alt="Portrait of Kanmani"
                referrerPolicy="no-referrer"
                className="h-auto w-56 rounded-2xl object-contain transition-transform duration-300 hover:scale-[1.02] sm:w-64 md:w-72"
              />)}
              <img
                src="/assets/canva/MAHb025DFhk.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute -bottom-3 -left-10 z-0 w-10 select-none"
              />
            </div>

            <h3 className="font-script-vibes mt-4 text-4xl text-[#891725] sm:text-5xl">
              Kanmani
            </h3>
            <img
              src="/assets/canva/MAHb08-Rn4M.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="mt-0.5 h-auto w-28 select-none"
            />
            <p className="font-serif-editorial mt-3 max-w-[300px] text-base leading-relaxed text-[#4b3825] sm:max-w-[340px] sm:text-lg">
              The Bride
            </p>
          </article>

          {/* Kannadasan */}
          <article className="couple-card-anoop flex flex-col items-center">
            <div className="relative inline-block">
              <img
                src="/assets/canva/MAHb02EYZ0U.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute -top-3 -right-5 z-10 w-7 select-none sm:w-8"
              />
              {weddingPhotos.groom && (<img
                src={weddingPhotos.groom}
                alt="Portrait of Kannadasan"
                referrerPolicy="no-referrer"
                className="h-auto w-56 rounded-2xl object-contain transition-transform duration-300 hover:scale-[1.02] sm:w-64 md:w-72"
              />)}
              <img
                src="/assets/canva/MAHb08ennfk.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute top-1/2 -left-10 z-0 w-8 select-none"
              />
            </div>

            <h3 className="font-script-vibes mt-4 text-4xl text-[#891725] sm:text-5xl">
              Kannadasan
            </h3>
            <img
              src="/assets/canva/MAHb0zctgiA.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="mt-0.5 h-auto w-28 select-none"
            />
            <p className="font-serif-editorial mt-3 max-w-[310px] text-base leading-relaxed text-[#4b3825] sm:max-w-[360px] sm:text-lg">
              The Groom
            </p>
          </article>
        </div>

        {/* Bottom Heart Flourish */}
        <FlourishDivider
          src="/assets/canva/MAHb0-TGn3A.png"
          className="mt-12 sm:mt-16"
          widthClass="w-64 sm:w-80"
        />
      </div>

      {/* Bottom-left & bottom-right upright corner rose clusters */}
      <img
        src="/assets/canva/MAHb1icvbpk.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-28 -scale-x-100 select-none [mask-image:linear-gradient(to_top,transparent_0%,black_10%)] sm:w-36 md:w-44"
      />
      <img
        src="/assets/canva/MAHb0zewfks.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute right-0 bottom-0 z-0 w-24 select-none [mask-image:linear-gradient(to_top,transparent_0%,black_10%)] sm:w-32 md:w-40"
      />
    </section>
  );
}
