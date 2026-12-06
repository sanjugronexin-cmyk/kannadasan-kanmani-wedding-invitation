
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, prefersReducedMotion, ScrollTrigger } from './lib/gsap';

import { InvitationLoader } from './components/InvitationLoader';
import { FloatingPetals } from './components/FloatingPetals';
import { HeroSection } from './components/HeroSection';
import { ScratchRevealSection } from './components/ScratchRevealSection';
import { CoupleSection } from './components/CoupleSection';
import { LoveStorySection } from './components/LoveStorySection';
import { MomentsSection } from './components/MomentsSection';
import { CelebrationSection } from './components/CelebrationSection';

import { VenueSection } from './components/VenueSection';

export default function App() {
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);
  const websiteRef = useRef<HTMLDivElement>(null);

  // Lock scrolling until the invitation is opened.
  useLayoutEffect(() => {
    if (!isInvitationOpened) {
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = '';
      };
    }

    document.body.style.overflow = '';
    ScrollTrigger.refresh(true);

    return undefined;
  }, [isInvitationOpened]);

  // Enable smooth scrolling only after the invitation opens.
  useEffect(() => {
    if (!isInvitationOpened || prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.05,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [isInvitationOpened]);

  const handleInvitationOpened = useCallback(() => {
    window.scrollTo({ top: 0 });
    setIsInvitationOpened(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f9e8d9] text-[#542315] selection:bg-[#891725]/15 selection:text-[#76061d]">

      {/* Invitation video loader */}
      {!isInvitationOpened && (
        <InvitationLoader
          websiteRef={websiteRef}
          onOpened={handleInvitationOpened}
        />
      )}

      {/* Wedding website - hidden from the very first render */}
      <div
        ref={websiteRef}
        className={`relative bg-[#f9e8d9] ${
          !isInvitationOpened
            ? 'z-40 h-[100dvh] overflow-hidden'
            : 'z-10 min-h-screen'
        }`}
        style={{
          opacity: isInvitationOpened ? 1 : 0,
          visibility: isInvitationOpened ? 'visible' : 'hidden',
          pointerEvents: isInvitationOpened ? 'auto' : 'none',
          transformOrigin: '50% 42%',
        }}
      >
        {isInvitationOpened && <FloatingPetals />}

        <main>
          <HeroSection isOpened={isInvitationOpened} />
          <ScratchRevealSection />
          <CoupleSection />
          <LoveStorySection />
          <MomentsSection />
          <CelebrationSection />
          <VenueSection />
        </main>

        <footer className="border-t border-[#d9b89c]/50 bg-[#f5dfc9] py-6 text-center">
          <p className="mb-2 px-5 font-serif-editorial text-[#542315]">
            We look forward to celebrating with you.
          </p>
          <p className="font-script-alex text-2xl text-[#76061d]">
            Kannadasan &amp; Kanmani
          </p>

          <p className="font-serif-baskerville mt-1 text-xs tracking-[0.18em] text-[#542315]/80 uppercase">
            14 February 2027 · V S Chellam Century Hall · Madurai
          </p>
        </footer>
      </div>
    </div>
  );
}
