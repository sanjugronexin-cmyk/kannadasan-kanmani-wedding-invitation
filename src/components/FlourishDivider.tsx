import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface FlourishDividerProps {
  src: string;
  className?: string;
  widthClass?: string;
}

export function FlourishDivider({
  src,
  className = '',
  widthClass = 'w-44 sm:w-52 md:w-60',
}: FlourishDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!ref.current) return;
        gsap.from(ref.current, {
          opacity: 0,
          scaleX: 0.84,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, ref);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={ref} className={`flex justify-center ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`${widthClass} h-auto select-none object-contain`}
      />
    </div>
  );
}
