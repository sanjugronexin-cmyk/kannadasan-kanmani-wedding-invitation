
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Volume2, VolumeX } from 'lucide-react';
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
  const musicRef = useRef<HTMLAudioElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const startMusic = useCallback(() => {
    musicRef.current?.play().catch(() => setIsMusicPlaying(false));
  }, []);

  const toggleMusic = () => {
    const music = musicRef.current;
    if (!music) return;
    if (music.paused) startMusic();
    else music.pause();
  };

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
      <audio
        ref={musicRef}
        src="/assets/audio/wedding-music.mp3"
        preload="none"
        loop
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />
      {isInvitationOpened && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
          className="fixed bottom-4 left-4 z-40 grid size-11 place-items-center rounded-full border border-[#d6a9a2] bg-[#fff9f6] text-[#76061d] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
        >
          {isMusicPlaying ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        </button>
      )}

      {/* Invitation video loader */}
      {!isInvitationOpened && (
        <InvitationLoader
          websiteRef={websiteRef}
          onStart={startMusic}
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
