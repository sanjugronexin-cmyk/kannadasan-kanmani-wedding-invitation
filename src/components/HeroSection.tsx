import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface HeroSectionProps {
  isOpened?: boolean;
}

export function HeroSection({ isOpened = true }: HeroSectionProps) {
  const artworkRef = useRef<HTMLImageElement>(null);
  const sparkleRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!isOpened) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(artworkRef.current, { opacity: 0.2, y: 36, scale: 0.975 }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });

      gsap.timeline({ delay: 1.4, repeat: -1, repeatDelay: 5 })
        .fromTo(sparkleRef.current, { opacity: 0, scale: 0.35 }, {
          opacity: 0.95,
          scale: 1,
          duration: 0.38,
          ease: 'sine.out',
        })
        .to(sparkleRef.current, { opacity: 0, scale: 0.65, duration: 0.55 });
    });

    return () => motion.revert();
  }, [isOpened]);

  return (
    <section id="hero" aria-labelledby="hero-title" className="overflow-hidden bg-[#f8e6da]">
      <div className="relative mx-auto max-w-[540px] overflow-hidden bg-[#fae9df]">
        <p className="sr-only">You are cordially invited to celebrate the wedding ceremony of</p>
        <h1 id="hero-title" className="sr-only">Kannadasan weds Kanmani</h1>
        <img
          ref={artworkRef}
          src="/assets/western-invitation-hero.png"
          alt=""
          width={841}
          height={1870}
          fetchPriority="high"
          className="block h-auto w-full select-none"
        />
        <span
          ref={sparkleRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-[54.4%] top-[73.9%] grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center text-sm text-white opacity-0 drop-shadow-[0_0_4px_#fff5cf]"
        >
          ✦
        </span>
      </div>
    </section>
  );
}
