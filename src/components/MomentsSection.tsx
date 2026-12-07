
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';
import { weddingPhotos } from '../lib/weddingPhotos';

interface MomentPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  cropPosition: string;
}

const MOMENT_PHOTOS: MomentPhoto[] = [
  { id: 'gallery-01', src: weddingPhotos['gallery-01'], cropPosition: '50% 52%', alt: 'Kannadasan and Kanmani', caption: 'A moment together' },
  { id: 'gallery-02', src: weddingPhotos['gallery-02'], cropPosition: '50% 25%', alt: 'Kannadasan and Kanmani', caption: 'Making memories together' },
  { id: 'gallery-03', src: weddingPhotos['gallery-03'], cropPosition: '50% 29%', alt: 'Kannadasan and Kanmani', caption: 'An everyday memory' },
  { id: 'gallery-04', src: weddingPhotos['gallery-04'], cropPosition: '50% 28%', alt: 'Kannadasan and Kanmani', caption: 'Together for the occasion' },
  { id: 'gallery-05', src: weddingPhotos['gallery-05'], cropPosition: '78% 50%', alt: 'Kannadasan and Kanmani', caption: 'A quiet moment together' },
  { id: 'gallery-06', src: weddingPhotos['gallery-06'], cropPosition: '50% 60%', alt: 'Kannadasan and Kanmani taking a selfie', caption: 'A selfie together' },
  { id: 'marathon', src: weddingPhotos['marathon'], cropPosition: '50% 43%', alt: 'Kannadasan and Kanmani', caption: 'we never thought this marathon going to be lifetime run😊' },
  { id: 'first-meeting', src: weddingPhotos['first-meeting'], cropPosition: '50% 55%', alt: 'Kannadasan and Kanmani', caption: 'Our first meeting at her home town - can’t say it’s a professional or personal meeting 😃' },
  { id: 'independence-day', src: weddingPhotos['independence-day'], cropPosition: '50% 49%', alt: 'Kannadasan and Kanmani', caption: 'Both are in an Independence Day Celebration but secretly we know we both are dependent 😊' },
].filter((photo) => Boolean(photo.src));

const AUTO_SCROLL_MS = 5000;
const FAVORITE_MOMENTS = MOMENT_PHOTOS.filter(({ id }) =>
  ['marathon', 'first-meeting', 'independence-day'].includes(id),
);
const SLIDE_DURATION = 1.15;

// Circular position calculation
function getClockwiseSlot(
  index: number,
  activeIndex: number,
  total: number
): number {
  const diff = (activeIndex - index + total) % total;
  return diff > Math.floor(total / 2) ? diff - total : diff;
}

// Original overlapping card positions
function getSlotTransform(slot: number) {
  if (slot === 0) {
    return {
      xPercent: -50,
      yPercent: -57,
      scale: 1,
      rotation: 0,
      opacity: 1,
      zIndex: 20,
    };
  }

  if (slot === -1) {
    return {
      xPercent: -116,
      yPercent: -47,
      scale: 0.78,
      rotation: -4,
      opacity: 0.9,
      zIndex: 10,
    };
  }

  if (slot === 1) {
    return {
      xPercent: 16,
      yPercent: -47,
      scale: 0.78,
      rotation: 4,
      opacity: 0.9,
      zIndex: 10,
    };
  }

  return {
    xPercent: slot < 0 ? -172 : 72,
    yPercent: -43,
    scale: 0.62,
    rotation: slot < 0 ? -8 : 8,
    opacity: 0,
    zIndex: 1,
  };
}

export function MomentsSection() {
  return MOMENT_PHOTOS.length > 0 ? <MomentsCarousel /> : null;
}

function MomentsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);

  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const initializedRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPhoto, setSelectedPhoto] =
    useState<MomentPhoto | null>(null);

  const total = MOMENT_PHOTOS.length;

  // Move carousel clockwise
  const goClockwise = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Move carousel counter-clockwise
  const goCounterClockwise = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Automatic infinite rotation every 5 seconds
  useEffect(() => {
    if (isPaused || selectedPhoto || prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SCROLL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, selectedPhoto, total]);

  // Initialize original card positions
  useLayoutEffect(() => {
    const initialSlots = MOMENT_PHOTOS.map((_, idx) =>
      getClockwiseSlot(idx, activeIndex, total)
    );

    if (!initializedRef.current) {
      MOMENT_PHOTOS.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        gsap.set(el, {
          ...getSlotTransform(initialSlots[idx]),
          force3D: true,
          transformOrigin: '50% 50%',
        });
      });

      initializedRef.current = true;
      return;
    }

    // Animate all cards together using one timeline.
    // No GSAP context is reverted during carousel movement.
    if (prefersReducedMotion()) {
      MOMENT_PHOTOS.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        gsap.set(el, getSlotTransform(initialSlots[idx]));
      });

      return;
    }

    const timeline = gsap.timeline({
      defaults: {
        duration: SLIDE_DURATION,
        ease: 'power3.inOut',
      },
    });

    MOMENT_PHOTOS.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;

      const slot = initialSlots[idx];
      const target = getSlotTransform(slot);

      timeline.to(
        el,
        {
          ...target,
          force3D: true,
          overwrite: 'auto',
        },
        0
      );
    });

    return () => {
      timeline.kill();
    };
  }, [activeIndex, total]);

  // Pause carousel when tab is not visible
  useEffect(() => {
    const handleVisibility = () => {
      setIsPaused(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Escape key closes lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // GSAP scroll entrance animations
  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.moments-header-el', {
          opacity: 0.75,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 94%',
            end: 'top 58%',
            scrub: 1,
          },
        });

        gsap.from('.moments-triptych-wrap', {
          opacity: 0.85,
          y: 38,
          scale: 0.92,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.moments-triptych-wrap',
            start: 'top 94%',
            end: 'top 56%',
            scrub: 1.05,
          },
        });

        gsap.from('.garland-divider', {
          opacity: 0,
          y: 26,
          scale: 0.96,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.garland-divider',
            start: 'top 96%',
            end: 'top 66%',
            scrub: 1,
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
      id="moments"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#f9e8d9] pt-12 pb-6 sm:pt-16 sm:pb-10 lg:pt-20"
    >
      <div
        className="relative z-10 mx-auto max-w-[430px] px-4 text-center md:max-w-[820px] lg:max-w-[1040px]"
        style={{ perspective: '900px' }}
      >
        <FlourishDivider
          src="/assets/canva/MAHb1U38N24.png"
          widthClass="w-44 sm:w-52"
        />

        <p className="moments-header-el font-serif-baskerville mt-4 text-xs tracking-[0.26em] text-[#321b0f] uppercase sm:text-sm">
          Captured Moments
        </p>

        <img
          src="/assets/canva/MAHb1UUBE6w.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="moments-header-el mx-auto mt-1.5 h-auto w-32 select-none"
        />

        <h2 className="moments-header-el mt-3 flex flex-wrap items-baseline justify-center gap-2">
          <span className="font-serif-baskerville text-3xl text-[#321b0f] sm:text-4xl md:text-5xl">
            Moments of
          </span>

          <span className="font-script-vibes text-5xl text-[#800b1f] sm:text-6xl md:text-7xl">
            Love
          </span>
        </h2>

        <FlourishDivider
          src="/assets/canva/MAHb1aFf3x0.png"
          className="mt-2"
          widthClass="w-40 sm:w-48"
        />

        {/* Original Three-Photo Overlapping Carousel */}
        <div
          className="moments-triptych-wrap relative mx-auto mt-10 flex max-w-[410px] items-center justify-center gap-1 sm:mt-14 sm:max-w-[600px] sm:gap-3 md:max-w-[740px] md:gap-5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goCounterClockwise}
            aria-label="Slide moments left"
            className="absolute top-1/2 left-0 z-30 flex h-10 w-10 -translate-y-1/2 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#c89643]/60 bg-[#fff8f0]/90 text-[#76061d] shadow-sm transition-all duration-150 hover:scale-105 hover:bg-[#fff2e2] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d] sm:static sm:h-11 sm:w-11 sm:translate-y-0"
          >
            <ChevronLeft
              className="h-5 w-5"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </button>

          {/* Carousel Stage */}
          <div className="moments-triptych relative aspect-[1/1.13] w-full flex-1 overflow-hidden sm:aspect-auto sm:h-[320px] sm:overflow-visible md:h-[390px]">
            {MOMENT_PHOTOS.map((photo, idx) => {
              const slot = getClockwiseSlot(idx, activeIndex, total);
              const isVisible = Math.abs(slot) <= 1;
              const isCenter = slot === 0;

              return (
                <button
                  key={photo.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  tabIndex={isVisible ? 0 : -1}
                  aria-hidden={!isVisible}
                  aria-label={
                    isCenter
                      ? `Enlarge current photo: ${photo.caption}`
                      : `Focus photo: ${photo.caption}`
                  }
                  onClick={() => {
                    if (isCenter) {
                      setSelectedPhoto(photo);
                    } else if (slot < 0) {
                      goClockwise();
                    } else {
                      goCounterClockwise();
                    }
                  }}
                  style={{
                    pointerEvents: isVisible ? 'auto' : 'none',
                    willChange: 'transform, opacity',
                  }}
                  className="group absolute top-1/2 left-1/2 w-[76%] cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76061d] sm:w-[48%]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    style={{ objectPosition: photo.cropPosition }}
                    className={`block aspect-[3/4] w-full rounded-2xl object-cover transition-shadow duration-300 select-none sm:aspect-[4/5] ${
                      isCenter
                        ? 'shadow-2xl'
                        : 'shadow-lg'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goClockwise}
            aria-label="Slide moments clockwise"
            className="absolute top-1/2 right-0 z-30 flex h-10 w-10 -translate-y-1/2 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#c89643]/60 bg-[#fff8f0]/90 text-[#76061d] shadow-sm transition-all duration-150 hover:scale-105 hover:bg-[#fff2e2] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d] sm:static sm:h-11 sm:w-11 sm:translate-y-0"
          >
            <ChevronRight
              className="h-5 w-5"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Slide Indicator Dots */}
        <div
          role="tablist"
          aria-label="Choose moment photo"
          className="mt-5 flex items-center justify-center gap-2"
        >
          {MOMENT_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}: ${photo.caption}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d] ${
                idx === activeIndex
                  ? 'w-6 bg-[#800b1f]'
                  : 'w-2 bg-[#c89643]/50 hover:bg-[#c89643]'
              }`}
            />
          ))}
        </div>

        <FlourishDivider
          src="/assets/canva/MAHb1Q4_G-U.png"
          className="mt-6"
          widthClass="w-40 sm:w-48"
        />

        <p className="font-serif-editorial mt-4 text-base text-[#521818] sm:text-lg">
          Every picture tells a little piece of our story.
        </p>

        {FAVORITE_MOMENTS.length > 0 && (
          <div className="mt-12" aria-labelledby="favorite-moments-title">
            <h3
              id="favorite-moments-title"
              className="font-script-vibes text-4xl text-[#76061d] sm:text-5xl"
            >
              Our Favorite Moments
            </h3>
            <div className="mx-auto mt-6 grid w-full gap-6 md:grid-cols-3">
              {FAVORITE_MOMENTS.map((photo) => (
                <figure
                  key={photo.id}
                  className="rounded-2xl border border-[#c89643]/60 bg-[#fff8f0] p-3 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={`Enlarge photo: ${photo.caption}`}
                    className="block w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      style={{ objectPosition: photo.cropPosition }}
                      className="mx-auto aspect-[3/4] w-full rounded-xl object-cover"
                    />
                  </button>
                  <figcaption className="font-serif-editorial mt-3 px-2 pb-2 text-base leading-relaxed text-[#76061d]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <FlourishDivider
          src="/assets/canva/MAHb1QGa8DY.png"
          className="mt-3"
          widthClass="w-48 sm:w-56"
        />
      </div>

      {/* Full-Width Crimson & Blush Rose Garland Divider */}
      <div className="garland-divider relative mt-8 w-full overflow-hidden sm:mt-12">
        <img
          src="/assets/canva/MAHb15pz7qg.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="mx-auto h-auto w-full min-w-[600px] max-w-[1440px] select-none object-cover"
        />
      </div>

      {/* Interactive Lightbox Preview */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1511]/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#c89643]/60 bg-[#f9e8d9] p-4 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#76061d] text-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              referrerPolicy="no-referrer"
              className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
            />

            <p className="font-serif-editorial mt-3 text-center text-lg text-[#521818]">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
