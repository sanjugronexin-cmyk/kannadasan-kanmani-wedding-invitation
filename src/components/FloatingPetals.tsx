import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface PetalConfig {
  id: number;
  src: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
  driftX: number;
  rotateStart: number;
  rotateEnd: number;
  opacity: number;
}

const PETAL_ASSETS = [
  '/assets/canva/MAHb0y4Ui5A.png',
  '/assets/canva/MAHb0y3jJQA.png',
  '/assets/canva/MAHb0xx2pTE.png',
  '/assets/canva/MAHb09HOBWU.png',
  '/assets/canva/MAHb08eGTzw.png',
  '/assets/canva/MAHb02t8LJw.png',
];

const PETALS: PetalConfig[] = [
  { id: 1, src: PETAL_ASSETS[0], left: '6%', size: 22, delay: 0, duration: 11, driftX: 32, rotateStart: -15, rotateEnd: 165, opacity: 0.72 },
  { id: 2, src: PETAL_ASSETS[1], left: '18%', size: 18, delay: 2.1, duration: 13, driftX: -28, rotateStart: 25, rotateEnd: -140, opacity: 0.64 },
  { id: 3, src: PETAL_ASSETS[2], left: '34%', size: 24, delay: 4.5, duration: 12, driftX: 24, rotateStart: 0, rotateEnd: 190, opacity: 0.58 },
  { id: 4, src: PETAL_ASSETS[3], left: '52%', size: 20, delay: 1.2, duration: 14, driftX: -36, rotateStart: 40, rotateEnd: -120, opacity: 0.62 },
  { id: 5, src: PETAL_ASSETS[4], left: '72%', size: 22, delay: 3.4, duration: 10.5, driftX: 28, rotateStart: -30, rotateEnd: 150, opacity: 0.68 },
  { id: 6, src: PETAL_ASSETS[5], left: '88%', size: 19, delay: 5.8, duration: 12.5, driftX: -22, rotateStart: 12, rotateEnd: 210, opacity: 0.7 },
  { id: 7, src: PETAL_ASSETS[0], left: '93%', size: 21, delay: 0.8, duration: 13.5, driftX: -30, rotateStart: -20, rotateEnd: 175, opacity: 0.6 },
];

export function FloatingPetals() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const nodes = containerRef.current?.querySelectorAll<HTMLElement>('.ambient-petal');
        if (!nodes) return;

        nodes.forEach((node, idx) => {
          const cfg = PETALS[idx];
          if (!cfg) return;

          gsap.set(node, {
            y: -60,
            x: 0,
            rotation: cfg.rotateStart,
            opacity: 0,
          });

          const tl = gsap.timeline({
            repeat: -1,
            delay: cfg.delay,
          });

          tl.to(node, {
            opacity: cfg.opacity,
            duration: 1.2,
            ease: 'sine.out',
          })
            .to(
              node,
              {
                y: '105vh',
                x: cfg.driftX,
                rotation: cfg.rotateEnd,
                duration: cfg.duration,
                ease: 'none',
              },
              0
            )
            .to(
              node,
              {
                opacity: 0,
                duration: 1.8,
                ease: 'sine.in',
              },
              cfg.duration - 1.8
            );
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {PETALS.map((petal) => (
        <img
          key={petal.id}
          src={petal.src}
          alt=""
          referrerPolicy="no-referrer"
          className="ambient-petal absolute top-0 select-none will-change-transform"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: 'auto',
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
