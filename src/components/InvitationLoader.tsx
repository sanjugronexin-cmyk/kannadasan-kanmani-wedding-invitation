import {
  type CSSProperties,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

interface InvitationLoaderProps {
  websiteRef: RefObject<HTMLDivElement | null>;
  onOpened: () => void;
}

const VIDEO_ASPECT = 9 / 16; // 720x1280 source envelope-opening video (~5.03s)

interface ViewportMetrics {
  vw: number;
  vh: number;
}

function computeVideoFrameGeometry(vw: number, vh: number) {
  const isMobilePortrait = vw < 640 && vh >= vw;

  if (isMobilePortrait) {
    // Edge-to-edge full-screen cover on mobile portrait so the wax seal & R&A stay dead-center
    let boxW = vh * VIDEO_ASPECT;
    let boxH = vh;
    if (boxW < vw) {
      boxW = vw;
      boxH = boxW / VIDEO_ASPECT;
    }
    return {
      isMobilePortrait,
      boxW,
      boxH,
      boxLeft: (vw - boxW) / 2,
      boxTop: (vh - boxH) / 2,
      needsSideFeather: false,
    };
  }

  // Tablet & Desktop: full viewport height 9:16 centerpiece dissolved seamlessly into embossed ivory paper
  let boxH = vh;
  let boxW = boxH * VIDEO_ASPECT;
  if (boxW > vw) {
    boxW = vw;
    boxH = boxW / VIDEO_ASPECT;
  }

  return {
    isMobilePortrait,
    boxW,
    boxH,
    boxLeft: (vw - boxW) / 2,
    boxTop: (vh - boxH) / 2,
    needsSideFeather: vw > boxW + 4,
  };
}

function EmbossedSideLeaves() {
  const filterId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55 select-none"
    >
      <defs>
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow
            dx="1"
            dy="2"
            stdDeviation="2.5"
            floodColor="#c7aa90"
            floodOpacity="0.34"
          />
          <feDropShadow
            dx="-1"
            dy="-1"
            stdDeviation="1.5"
            floodColor="#ffffff"
            floodOpacity="0.88"
          />
        </filter>
      </defs>
      <g
        fill="none"
        stroke="#f3ece5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${filterId})`}
      >
        <path d="M-20 120 C90 95, 190 155, 215 260 C125 265, 35 205, -20 120 Z" />
        <path d="M35 310 C150 280, 260 350, 275 450 C175 455, 75 395, 35 310 Z" />
        <path d="M-10 640 C105 585, 230 620, 265 735 C155 765, 50 725, -10 640 Z" />
        <path d="M120 790 C210 735, 315 765, 345 875 C245 895, 165 860, 120 790 Z" />
        <path d="M1460 110 C1345 90, 1245 160, 1220 270 C1315 270, 1405 205, 1460 110 Z" />
        <path d="M1410 315 C1290 290, 1185 360, 1170 460 C1270 465, 1365 400, 1410 315 Z" />
        <path d="M1450 645 C1330 590, 1205 630, 1175 745 C1285 775, 1390 730, 1450 645 Z" />
        <path d="M1320 795 C1230 740, 1125 770, 1095 880 C1195 900, 1275 865, 1320 795 Z" />
      </g>
    </svg>
  );
}

export function InvitationLoader({
  websiteRef,
  onOpened,
}: InvitationLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sealPromptRef = useRef<HTMLDivElement>(null);
  const sealOverlayRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const hasTriggeredRevealRef = useRef(false);

  const [phase, setPhase] = useState<"idle" | "playing" | "revealing">("idle");

  const [viewport, setViewport] = useState<ViewportMetrics>(() => {
    if (typeof window === "undefined") return { vw: 1280, vh: 800 };
    return {
      vw: window.innerWidth,
      vh: window.innerHeight,
    };
  });

  useEffect(() => {
    const updateSize = () => {
      setViewport({
        vw: window.innerWidth,
        vh: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const geom = useMemo(
    () => computeVideoFrameGeometry(viewport.vw, viewport.vh),
    [viewport.vw, viewport.vh],
  );

  // Position the real website cleanly behind the envelope portal before first paint
  useLayoutEffect(() => {
    const siteEl = websiteRef.current;
    if (!siteEl) return;

    const ctx = gsap.context(() => {
      gsap.set(siteEl, {
        autoAlpha: 0,
        scale: 0.94,
        y: 22,
        transformOrigin: "50% 42%",
        overflow: "hidden",
      });
    });

    return () => ctx.revert();
  }, [websiteRef]);

  // Entrance & ambient wax-seal ring pulse on the closed video cover
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".loader-envelope-frame", {
          opacity: 0,
          scale: 1.015,
          duration: 0.65,
          ease: "power2.out",
        });

        gsap.from(".loader-monogram", {
          opacity: 0,
          scale: 0.88,
          duration: 0.6,
          delay: 0.14,
          ease: "power3.out",
        });

        gsap.to(".loader-seal-ring", {
          scale: 1.08,
          opacity: 0.25,
          duration: 1.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, overlayRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const triggerWebsiteReveal = useCallback(() => {
    if (hasTriggeredRevealRef.current) return;
    hasTriggeredRevealRef.current = true;
    setPhase("revealing");

    const siteEl = websiteRef.current;

    if (prefersReducedMotion()) {
      if (siteEl) {
        gsap.set(siteEl, { clearProps: "transform,opacity,overflow" });
      }
      onOpened();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (siteEl) {
          gsap.set(siteEl, { clearProps: "transform,opacity,overflow" });
        }
        onOpened();
      },
    });

    // Cross-dissolve the sunlit opened-envelope bloom into the scaling live wedding website
    tl.to(
      siteEl,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.82,
        ease: "power3.out",
      },
      0,
    )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          scale: 1.04,
          duration: 0.72,
          ease: "power2.inOut",
        },
        0.06,
      )
      .to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        0.15,
      );
  }, [onOpened, websiteRef]);

  const handleOpen = async () => {
    if (phase !== "idle") return;

    if (prefersReducedMotion()) {
      triggerWebsiteReveal();
      return;
    }

    setPhase("playing");

    // Quickly dissolve the monogram & CTA button before the 3D envelope seal lifts in the video
    gsap.to([sealPromptRef.current, sealOverlayRef.current], {
      opacity: 0,
      scale: 0.96,
      duration: 0.22,
      ease: "power2.in",
    });

    const videoEl = videoRef.current;
    if (!videoEl) {
      triggerWebsiteReveal();
      return;
    }

    try {
      videoEl.currentTime = 0;
      videoEl.muted = true;
      await videoEl.play();
    } catch {
      triggerWebsiteReveal();
    }
  };

  // Track video playback at 60fps to bloom wide-screen light smoothly and hand off right at the white-gold finale
  useEffect(() => {
    if (phase !== "playing") return;

    let rafId = 0;
    const syncPlayback = () => {
      const videoEl = videoRef.current;
      if (!videoEl || hasTriggeredRevealRef.current) return;

      const duration =
        Number.isFinite(videoEl.duration) && videoEl.duration > 0
          ? videoEl.duration
          : 5.03;
      const t = videoEl.currentTime;

      if (bloomRef.current) {
        const bloomStart = Math.max(0, duration - 1.45);
        const bloomSpan = 1.05;
        const normalized =
          t >= bloomStart ? Math.min(1, (t - bloomStart) / bloomSpan) : 0;
        bloomRef.current.style.opacity = normalized.toFixed(3);
      }

      if (t >= duration - 0.14) {
        triggerWebsiteReveal();
        return;
      }

      rafId = window.requestAnimationFrame(syncPlayback);
    };

    rafId = window.requestAnimationFrame(syncPlayback);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, triggerWebsiteReveal]);

  const handleSkip = () => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
    }
    if (bloomRef.current) {
      bloomRef.current.style.opacity = "1";
    }
    triggerWebsiteReveal();
  };

  const videoFrameStyle: CSSProperties = {
    position: "absolute",
    left: `${geom.boxLeft}px`,
    top: `${geom.boxTop}px`,
    width: `${geom.boxW}px`,
    height: `${geom.boxH}px`,
  };

  const sideFeatherStyle: CSSProperties = geom.needsSideFeather
    ? {
        maskImage:
          "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
      }
    : {};

  // Proportional monogram & button sizes synced to the video's rendered width
  const monogramLetterSize = `${Math.max(24, Math.min(48, geom.boxW * 0.092))}px`;
  const monogramAmpSize = `${Math.max(12, Math.min(22, geom.boxW * 0.044))}px`;
  const buttonFontSize = `${Math.max(10.5, Math.min(13, geom.boxW * 0.028))}px`;

  return (
    <>
      {/* Studio warm cream backdrop behind the emerging live website (z-30) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, #fbf6ef 0%, #f4ebe2 60%, #eadfd3 100%)",
        }}
      />

      {/* Full-viewport Responsive Envelope Video Overlay (z-50) */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Wedding Invitation Envelope"
        className="fixed inset-0 z-50 overflow-hidden"
      >
        <div
          className="loader-envelope-frame relative h-[100dvh] w-full overflow-hidden"
          style={{
            // Sampled directly from frame 0 of envelope-vid_25ebef5e.mp4 for seamless wide-screen edges
            background:
              "linear-gradient(180deg, #f4eee7 0%, #efe9e2 52%, #e7e3d9 100%)",
          }}
        >
          {/* Matching embossed leaves flanking tablet & desktop viewports */}
          <EmbossedSideLeaves />

          {/* Centered 9:16 Video Container (full cover on mobile, softly feathered full-height on tablet/desktop) */}
          <div style={videoFrameStyle} className="pointer-events-none">
            <div className="relative h-full w-full" style={sideFeatherStyle}>
              <video
                ref={videoRef}
                src="/assets/audio/envelope-vid.mp4#t=0.001"
                muted
                playsInline
                preload="auto"
                onEnded={triggerWebsiteReveal}
                onError={triggerWebsiteReveal}
                className="h-full w-full object-cover select-none"
              />
            </div>
          </div>

          {/* Full-viewport sunlit cream-white radiance synced with the video's final glow */}
          <div
            ref={bloomRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20"
            style={{
              opacity: 0,
              background:
                "radial-gradient(circle at 50% 48%, rgba(252,252,252,0.98) 0%, rgba(251,246,238,0.96) 58%, rgba(249,232,217,0.94) 100%)",
            }}
          />

          {/* Interactive R & A Monogram locked to the blank circular wax seal on Frame 0 */}
          <div style={videoFrameStyle} className="pointer-events-none z-30">
            <div
              ref={sealOverlayRef}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                phase === "idle" ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                left: "50%",
                top: "58%",
                width: "34%",
                aspectRatio: "1 / 1",
              }}
            >
              <button
                type="button"
                onClick={handleOpen}
                disabled={phase !== "idle"}
                aria-label="Open Kanmani and Kannadasan wedding invitation"
                className="group relative flex h-full w-full cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76061d]"
              >
                <span
                  aria-hidden="true"
                  className="loader-seal-ring pointer-events-none absolute inset-[2%] rounded-full border border-[#b4746e]/45"
                />
                <span className="loader-monogram flex items-baseline justify-center gap-0.5 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                  <span
                    className="font-script-alex leading-none text-[#7a1e28] drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]"
                    style={{ fontSize: monogramLetterSize }}
                  >
                    K
                  </span>
                  <span
                    className="font-serif-editorial mx-0.5 leading-none italic text-[#9f6826]"
                    style={{ fontSize: monogramAmpSize }}
                  >
                    &amp;
                  </span>
                  <span
                    className="font-script-alex leading-none text-[#7a1e28] drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]"
                    style={{ fontSize: monogramLetterSize }}
                  >
                    K
                  </span>
                </span>
              </button>
            </div>

            {/* Responsive Tap to Open CTA centered cleanly beneath the wax seal */}
            <div
              ref={sealPromptRef}
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 ${
                phase === "idle" ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{ top: "83.5%" }}
            >
              <button
                type="button"
                onClick={handleOpen}
                disabled={phase !== "idle"}
                style={{ fontSize: buttonFontSize }}
                className="group flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#d6a9a2]/90 bg-gradient-to-b from-[#fff9f6] to-[#faeae6] px-6 py-2.5 font-serif-baskerville font-medium tracking-[0.18em] whitespace-nowrap text-[#6d2229] uppercase shadow-[0_6px_18px_-4px_rgba(118,6,29,0.18)] transition-all duration-200 hover:scale-[1.03] hover:from-[#fff5f1] hover:to-[#f8e1dc] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 shrink-0 text-[#b46d75] transition-transform duration-200 group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M6 0.8L7.4 4.6L11.2 6L7.4 7.4L6 11.2L4.6 7.4L0.8 6L4.6 4.6Z" />
                </svg>
                <span>Tap to Open</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 shrink-0 text-[#b46d75] transition-transform duration-200 group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M6 0.8L7.4 4.6L11.2 6L7.4 7.4L6 11.2L4.6 7.4L0.8 6L4.6 4.6Z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Subtle accessible Skip option visible only while the envelope video is playing */}
          {phase === "playing" && (
            <button
              type="button"
              onClick={handleSkip}
              className="fixed right-4 bottom-4 z-40 min-h-[44px] cursor-pointer rounded-full border border-[#d6a9a2]/60 bg-[#fff9f6]/80 px-4 py-2 font-serif-baskerville text-xs tracking-[0.16em] text-[#6d2229]/85 uppercase backdrop-blur-sm transition-colors hover:bg-[#fff5f1] hover:text-[#6d2229] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d] sm:right-6 sm:bottom-6"
            >
              Skip
            </button>
          )}
        </div>
      </div>
    </>
  );
}
