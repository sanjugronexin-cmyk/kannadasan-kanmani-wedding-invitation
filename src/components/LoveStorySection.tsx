import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';

interface StoryFrameProps {
  title: string;
  body: string;
  emoji: string;
}

function OrnateStoryBox({ title, body, emoji }: StoryFrameProps) {
  return (
    <div className="relative rounded-xl border border-[#af6716]/45 bg-[#fcf3ea]/80 px-4 py-4 text-center shadow-[0_6px_18px_rgba(84,35,21,0.05)] sm:px-6 sm:py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#af6716]/25"
      />
      <span aria-hidden="true" className="relative mb-1 inline-flex size-10 items-center justify-center rounded-full bg-[#f5dfca] text-xl">
        {emoji}
      </span>
      <h3 className="font-serif-baskerville relative text-base font-bold text-[#921f2f] sm:text-lg">
        {title}
      </h3>
      <p className="font-serif-cardo relative mt-1.5 text-xs leading-relaxed text-[#625744] sm:text-sm md:text-base">
        {body}
      </p>
    </div>
  );
}

export function LoveStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.story-header > *', {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.story-header',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 1.0,
          },
        });

        const rows = sectionRef.current?.querySelectorAll<HTMLElement>('.story-row');
        rows?.forEach((row) => {
          const rightEl = row.querySelector('.story-col-right');
          const marker = row.querySelector('.story-node-marker');

          if (marker) {
            gsap.from(marker, {
              opacity: 0,
              scale: 0.25,
              rotation: -90,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                end: 'top 58%',
                scrub: 0.95,
              },
            });
          }

          if (rightEl) {
            gsap.from(rightEl, {
              opacity: 0,
              x: 96,
              y: 28,
              rotation: 4.5,
              scale: 0.91,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 94%',
                end: 'top 54%',
                scrub: 1.05,
              },
            });
          }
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
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] py-12 sm:py-16 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[430px] px-4 md:max-w-[800px] md:px-8 lg:max-w-[980px]">
        {/* Header */}
        <div
          className="story-header flex flex-col items-center text-center"
          style={{ perspective: '900px' }}
        >
          <img
            src="/assets/canva/MAHb07z1w58.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mb-2 h-auto w-9 select-none"
          />
          <p className="font-serif-baskerville text-xs tracking-[0.26em] text-[#625744] uppercase sm:text-sm">
            Our Journey
          </p>
          <h2 className="font-script-vibes mt-1 text-5xl text-[#921f2f] sm:text-6xl">
            Our Love Story
          </h2>
        </div>

        <div className="mx-auto mt-6 max-w-xl space-y-4 text-center font-serif-cardo text-base leading-relaxed text-[#625744]">
          <p>In this little journey called life, we never know when or where we will meet the love of our life. Sometimes, love finds us unexpectedly, even when we least expect it. Our story began in just the same way.</p>
          <p>We first met in 2020 at her workplace, where he happened to interrupt her lunch 😃. What began as a professional conversation slowly blossomed into something personal, neither of us knowing that this chance encounter would mark the beginning of our beautiful story.</p>
          <p>Later, we connected on social media. After exchanging numbers, we gradually started sharing our thoughts, stories and laughter, and eventually, our hearts. ❤️</p>
        </div>
        <h3 className="mt-10 text-center font-serif-baskerville text-xl font-bold text-[#921f2f] sm:text-2xl">
          Our Journey Together
        </h3>
        <ol className="story-timeline relative mx-auto mt-6 max-w-xl space-y-6 border-l border-[#af6716]/45 pl-5 sm:pl-8">
          {[
            ['2020 – 2021', 'A Professional Journey', '💼'],
            ['2022 – 2024', 'From Friendship to Love', '💕'],
            ['2024', 'She decided to move to the UK to pursue her master’s degree.', '🎓'],
            ['2024 – 2026', 'Love Across the Miles – Our Long-Distance Journey', '✈️'],
            ['14 February 2027', 'The Day Our Forever Begins! 💍', '🎉'],
          ].map(([date, milestone, emoji]) => (
            <li key={date} className="story-row relative">
              <span aria-hidden="true" className="story-node-marker absolute -left-[25px] top-6 size-2.5 rounded-full bg-[#921f2f] sm:-left-[37px]" />
              <div className="story-col-right">
                <OrnateStoryBox title={date} body={milestone} emoji={emoji} />
              </div>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 max-w-xl text-center font-serif-cardo text-base leading-relaxed text-[#625744]">
          And now, the chatterbox boy and the silent girl are ready to fly together, towards a lifetime of love, laughter and togetherness. ❤️
        </p>
        <FlourishDivider src="/assets/canva/MAHb07z1w58.png" className="mt-10" widthClass="w-8" />
      </div>
    </section>
  );
}
