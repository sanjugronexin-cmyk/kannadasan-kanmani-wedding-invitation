import { useId, useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

const ARTWORK = '/assets/western-invitation-hero.png';
const WIDTH = 841;
const HEIGHT = 1870;

// Bounds are measured in the original artwork's pixels.
const LAYERS = [
  { id: 'ribbon', x: 125, y: 190, w: 573, h: 262 },
  { id: 'invitation', x: 200, y: 485, w: 440, h: 133 },
  { id: 'heart', x: 222, y: 625, w: 398, h: 56 },
  { id: 'wedding', x: 139, y: 695, w: 581, h: 234 },
  { id: 'groom', x: 108, y: 960, w: 632, h: 153 },
  { id: 'weds', x: 162, y: 1113, w: 516, h: 65 },
  { id: 'bride', x: 158, y: 1178, w: 517, h: 156 },
  { id: 'rings', x: 250, y: 1352, w: 302, h: 166 },
] as const;

export function HeroSection({ isOpened = true }: { isOpened?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const maskId = useId();

  useLayoutEffect(() => {
    if (!isOpened || !stageRef.current) return;
    const stage = stageRef.current;
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const layers = stage.querySelectorAll('[data-hero-layer]');
      const rings = stage.querySelector('[data-hero-rings]');
      const entrance = gsap.timeline();
      entrance.from(layers, {
        opacity: 0,
        clipPath: 'inset(22% 0 0 0)',
        duration: 0.55,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'opacity,clipPath',
      });
      if (rings) {
        gsap.to(rings, {
          y: -4,
          duration: 2.1,
          delay: entrance.duration(),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });
    return () => motion.revert();
  }, [isOpened]);

  return (
    <section id="hero" aria-labelledby="hero-title" className="overflow-hidden bg-[#f8e6da]">
      <div ref={stageRef} className="relative mx-auto max-w-[540px] overflow-hidden bg-[#fbece2]">
        <p className="sr-only">You are cordially invited to celebrate the wedding ceremony of</p>
        <h1 id="hero-title" className="sr-only">Kannadasan weds Kanmani</h1>
        <img src={ARTWORK} alt="" width={WIDTH} height={HEIGHT} fetchPriority="high" className="absolute inset-0 h-full w-full opacity-0" />
        <svg aria-hidden="true" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width={WIDTH} height={HEIGHT} className="block h-auto w-full">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
              <rect width={WIDTH} height={HEIGHT} fill="white" />
              {LAYERS.map(({ id, x, y, w, h }) => (
                <rect key={id} x={x} y={y} width={w} height={h} fill="black" />
              ))}
            </mask>
          </defs>
          <image href={ARTWORK} width={WIDTH} height={HEIGHT} mask={`url(#${maskId})`} />
        </svg>
        {LAYERS.map(({ id, x, y, w, h }) => (
          <div
            key={id}
            aria-hidden="true"
            data-hero-layer
            className="pointer-events-none absolute"
            style={{ left: `${x / WIDTH * 100}%`, top: `${y / HEIGHT * 100}%`, width: `${w / WIDTH * 100}%`, height: `${h / HEIGHT * 100}%` }}
          >
            <div
              data-hero-rings={id === 'rings' ? '' : undefined}
              className="h-full w-full bg-no-repeat"
              style={{
                backgroundImage: `url(${ARTWORK})`,
                backgroundSize: `${WIDTH / w * 100}% ${HEIGHT / h * 100}%`,
                backgroundPosition: `${x / (WIDTH - w) * 100}% ${y / (HEIGHT - h) * 100}%`,
                ...(id === 'rings' && isOpened ? {
                  maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent), linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)',
                  maskComposite: 'intersect',
                } : {}),
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
