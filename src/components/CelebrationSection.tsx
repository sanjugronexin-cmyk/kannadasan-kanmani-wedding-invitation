import { useEffect, useRef } from 'react';
import { Calendar, Clock, CalendarPlus } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';

const calendarEvents = [
  { title: 'Reception', date: '20270213', nextDate: '20270214' },
  { title: 'Wedding', date: '20270214', nextDate: '20270215' },
];
const venue = 'V S Chellam Century Hall, Madurai';

function googleCalendarUrl({ title, date, nextDate }: (typeof calendarEvents)[number]) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${title} - Kannadasan & Kanmani`,
    dates: `${date}/${nextDate}`,
    location: venue,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

interface EventPlaqueProps {
  title: string;
  illustrationSrc: string;
  illustrationAlt: string;
  dateStr: string;
  timeStr?: string;
  cardClass: string;
}

function EventPlaque({
  title,
  illustrationSrc,
  illustrationAlt,
  dateStr,
  timeStr,
  cardClass,
}: EventPlaqueProps) {
  return (
    <article className={`${cardClass} flex flex-col items-center`}>
      {/* Arch illustration */}
      <div className="relative flex justify-center">
        <img
          src={illustrationSrc}
          alt={illustrationAlt}
          referrerPolicy="no-referrer"
          className="h-auto w-56 select-none sm:w-64 md:w-72"
        />
      </div>

      {/* Ornate Gold Plaque */}
      <div className="relative -mt-2 w-full max-w-[320px] sm:max-w-[360px]">
        <img
          src="/assets/canva/MAHb1qNmBVY.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-auto w-full select-none drop-shadow-md"
        />

        {/* Overlay content inside plaque */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-3 text-center">
          <img
            src="/assets/canva/MAHb1gyJFi8.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-auto w-6 select-none sm:w-7"
          />

          <h3 className="font-serif-baskerville mt-0.5 text-sm font-semibold tracking-[0.26em] text-[#7b0f0f] uppercase sm:text-base">
            {title}
          </h3>

          <img
            src="/assets/canva/MAHb1jn46wI.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="my-1 h-auto w-6 select-none"
          />

          <div className="mt-1 w-full max-w-[215px] space-y-1.5 text-xs text-[#2b1511] sm:max-w-[240px] sm:text-sm">
            <div className="grid grid-cols-[16px_1fr_auto] items-center gap-2 border-b border-[#9f6826]/25 pb-1">
              <Calendar className="h-3.5 w-3.5 text-[#7b0f0f]" aria-hidden="true" />
              <span className="font-serif-baskerville text-left font-bold tracking-wider text-[#7b0f0f]">
                DATE :
              </span>
              <span className="font-serif-baskerville text-lg leading-tight font-bold whitespace-nowrap text-[#7b0f0f] tabular-nums sm:text-2xl">
                {dateStr}
              </span>
            </div>

            {timeStr && (<div className="grid grid-cols-[16px_1fr_auto] items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#7b0f0f]" aria-hidden="true" />
              <span className="font-serif-baskerville text-left font-medium tracking-wider text-[#7b0f0f]">
                TIME
              </span>
              <span className="font-serif-editorial tabular-nums font-semibold tracking-wide text-[#2b1511]">
                {timeStr}
              </span>
            </div>)}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CelebrationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.celebration-header > *', {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.celebration-header',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 1.0,
          },
        });

        gsap.from('.celebration-wedding', {
          opacity: 0,
          x: -96,
          y: 30,
          rotation: -4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.celebration-wedding',
            start: 'top 94%',
            end: 'top 54%',
            scrub: 1.05,
          },
        });

        gsap.from('.celebration-reception', {
          opacity: 0,
          x: 96,
          y: 30,
          rotation: 4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.celebration-reception',
            start: 'top 94%',
            end: 'top 54%',
            scrub: 1.05,
          },
        });

        gsap.to('.celebration-sprig-right', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.0,
          },
        });

        gsap.to('.celebration-sprig-left', {
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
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

  const handleDownloadICS = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kannadasan and Kanmani Wedding//EN',
      ...calendarEvents.flatMap(({ date, nextDate, title }) => [
        'BEGIN:VEVENT',
        `UID:kanmani-kannadasan-${date}@wedding`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
        `DTSTART;VALUE=DATE:${date}`,
        `DTEND;VALUE=DATE:${nextDate}`,
        `SUMMARY:${title} - Kannadasan & Kanmani`,
        'LOCATION:V S Chellam Century Hall\\, Madurai',
        'END:VEVENT',
      ]),
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kannadasan-Kanmani-Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
  };

  return (
    <section
      id="celebration"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] py-12 sm:py-16 lg:py-24"
    >
      {/* Side botanical sprigs */}
      <img
        src="/assets/canva/MAHb1TGx_yM.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="celebration-sprig-right pointer-events-none absolute top-28 right-0 z-0 w-16 select-none sm:w-20"
      />
      <img
        src="/assets/canva/MAHb1TGx_yM.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="celebration-sprig-left pointer-events-none absolute bottom-24 left-0 z-0 w-16 -scale-x-100 select-none sm:w-20"
      />

      <div className="relative z-10 mx-auto max-w-[430px] px-5 text-center md:max-w-[820px] lg:max-w-[1040px]">
        <div
          className="celebration-header flex flex-col items-center"
          style={{ perspective: '900px' }}
        >
          <FlourishDivider src="/assets/canva/MAHb1Yv_TAE.png" widthClass="w-48 sm:w-56" />

          <h2 className="font-serif-baskerville mt-4 text-sm tracking-[0.28em] text-[#4f1813] uppercase sm:text-base">
            The Celebration
          </h2>
        </div>

        {/* 1-col on mobile (360-430), 2-col on tablet & desktop */}
        <div className="celebration-grid mt-8 grid grid-cols-1 gap-12 md:mt-12 md:grid-cols-2 md:gap-10 lg:gap-14">
          <EventPlaque
            title="Reception"
            illustrationSrc="/assets/canva/MAHb1UVuWX8.png"
            illustrationAlt="Illustrated couple seated at reception table framed by floral arch"
            dateStr="13.02.2027"
            cardClass="celebration-reception"
          />

          <EventPlaque
            title="Wedding"
            illustrationSrc="/assets/canva/MAHb1Zh9hBc.png"
            illustrationAlt="Illustrated Indian bride and groom under a rose floral mandap arch"
            dateStr="14.02.2027"
            cardClass="celebration-wedding"
          />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3" aria-label="Add to Google Calendar">
          {calendarEvents.map((event) => (
            <a
              key={event.date}
              href={googleCalendarUrl(event)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#c49245]/70 bg-gradient-to-b from-[#f7dfb0] to-[#dfb162] px-4 py-2.5 font-serif-baskerville text-xs font-semibold text-[#4f1813] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
              aria-label={`Add ${event.title} to Google Calendar`}
            >
              <CalendarPlus className="h-4 w-4 text-[#7b0f0f]" aria-hidden="true" />
              {event.title} · Google Calendar
            </a>
          ))}
        </div>
        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={handleDownloadICS}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#c49245]/70 bg-gradient-to-b from-[#f7dfb0] to-[#dfb162] px-6 py-2.5 font-serif-baskerville text-xs font-semibold tracking-wider text-[#4f1813] uppercase shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d] sm:text-sm"
          >
            <CalendarPlus className="h-4 w-4 text-[#7b0f0f]" aria-hidden="true" />
            <span>Download both events (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
