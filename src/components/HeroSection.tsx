import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface HeroSectionProps {
  isOpened?: boolean;
}

export function HeroSection({ isOpened = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpened) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Gentle swaying brass hanging lanterns (top-right)
        gsap.to('.hero-lanterns-top', {
          rotation: 1.9,
          transformOrigin: 'top center',
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Organic dual-harmonic breeze on the top-left floral branch (no skew distortion)
        gsap.to('.hero-floral-top', {
          rotation: 1.45,
          transformOrigin: '0% 0%',
          duration: 4.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-floral-top', {
          x: 2.5,
          y: 1.5,
          duration: 6.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Top-left floral branch & top-right lanterns sway organically; bottom-right rose stays flush for its mirrored pair below

        // Gentle levitation on the interlocking gold rings
        gsap.to('.hero-rings', {
          y: -5,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [isOpened]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#f9e8d9] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle blush watercolor radial washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-30 blur-3xl sm:h-[580px] sm:w-[580px]"
        style={{
          background: 'radial-gradient(circle, rgba(226,158,158,0.45) 0%, rgba(249,232,217,0) 70%)',
        }}
      />

      {/* Top-left floral arrangement swaying in the wind */}
      <img
        src="/assets/canva/MAHb0-Y4SmE.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hero-floral-top pointer-events-none absolute -top-2 z-10 w-32 select-none will-change-transform sm:w-66 md:w-76 lg:w-94"
      />

      {/* Top-right hanging brass geometric lanterns */}
      <img
        src="/assets/canva/MAHb0_gVkb0.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hero-lanterns-top pointer-events-none absolute top-0 right-2 z-10 w-20 select-none will-change-transform sm:right-6 sm:w-28 md:right-12 md:w-32 lg:right-20 lg:w-36"
      />

      {/* Main centered editorial container */}
      <div
        className="relative z-10 mx-auto flex max-w-[430px] flex-col items-center px-6 text-center md:max-w-[760px] lg:max-w-[960px]"
        style={{ perspective: '900px' }}
      >
        {/* Ganesh Motif */}
        <img
          src="/assets/canva/MAHb083DFd8.png"
          alt="Lord Ganesha gold motif"
          referrerPolicy="no-referrer"
          className="hero-ganesha mt-10 h-auto w-14 select-none sm:mt-8 sm:w-16 md:w-20"
        />

        {/* Sacred Invocation */}
        <p className="hero-invocation font-serif-newsreader mt-4 text-sm tracking-[0.04em] text-[#542315] sm:text-base md:text-lg">
          || Shree Ganeshaya Namah ||
        </p>

        {/* Invitation copy */}
        <p className="hero-intro-copy font-serif-newsreader mt-5 max-w-[330px] text-base leading-relaxed text-[#542315] sm:max-w-[460px] sm:text-lg md:max-w-[540px] md:text-xl">
          We cordially invite you to witness the beginning of our forever and celebrate the
          wedding ceremony of
        </p>

        {/* Couple Names Lockup */}
        <div className="mt-7 flex w-full flex-col items-center sm:mt-9">
          <h1 className="hero-name-roopa font-script-alex text-[clamp(3rem,14vw,4.5rem)] leading-[0.95] font-normal text-[#76061d] sm:text-[5.5rem] md:text-[6.25rem] lg:text-[7rem]">
            Kanmani
          </h1>

          <div className="hero-weds-row my-2 flex w-full max-w-[310px] items-center justify-center gap-3 sm:max-w-[380px] sm:gap-5">
            <img
              src="/assets/canva/MAHb08C3i3I.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-auto w-20 flex-1 object-contain sm:w-28"
            />
            <span className="font-script-alex shrink-0 text-3xl text-[#9f6826] sm:text-4xl md:text-[2.6rem]">
              weds
            </span>
            <img
              src="/assets/canva/MAHb03OQYgQ.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-auto w-20 flex-1 object-contain sm:w-28"
            />
          </div>

          <p className="hero-name-anoop font-script-alex text-[clamp(3rem,14vw,4.5rem)] leading-[0.95] font-normal text-[#76061d] sm:text-[5.5rem] md:text-[6.25rem] lg:text-[7rem]">
            Kannadasan
          </p>
        </div>

        {/* Interlocking Gold Rings */}
        <img
          src="/assets/canva/MAHb0wNuKQU.png"
          alt="Interlocking gold wedding rings"
          referrerPolicy="no-referrer"
          className="hero-rings mt-6 h-auto w-16 select-none sm:mt-8 sm:w-20"
        />

        {/* Ornate Heart Flourish */}
        <img
          src="/assets/canva/MAHb06FoJK8.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="hero-flourish mt-3 h-auto w-52 select-none sm:w-64 md:w-72"
        />
      </div>

      {/* Bottom-left candlelit brass lanterns */}
      <img
        src="/assets/canva/MAHb08bieW4.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hero-bottom-left animate-candlelight pointer-events-none absolute -bottom-2 -left-2 z-0 w-36 select-none sm:w-48 md:w-56 lg:left-0 lg:w-64"
      />

      {/* Bottom-right lush rose bouquet (mirrors seamlessly into top-right of next section) */}
      <img
        src="/assets/canva/MAHb0zewfks.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hero-bottom-right pointer-events-none absolute right-0 bottom-0 z-10 w-36 select-none sm:w-48 md:w-56 lg:w-64"
      />
    </section>
  );
}
