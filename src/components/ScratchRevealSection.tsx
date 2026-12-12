import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { FlourishDivider } from "./FlourishDivider";

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  hasPassed: boolean;
}

// Count down to the start of the wedding date in Madurai.
const WEDDING_TARGET_MS = new Date("2027-02-14T00:00:00+05:30").getTime();

function computeTimeLeft(): TimeLeft {
  const diff = WEDDING_TARGET_MS - Date.now();
  if (diff <= 0) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      hasPassed: true,
    };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    hasPassed: false,
  };
}

export function ScratchRevealSection() {
  const confettiRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const isDrawingRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (!isRevealed || prefersReducedMotion() || !confettiRef.current) return;

    const pieces = confettiRef.current.children;
    const burst = gsap.timeline({ delay: 0.15 });

    burst.to(pieces, {
      opacity: 1,
      x: (index) => (index % 2 === 0 ? -1 : 1) * (24 + (index * 23) % 122),
      y: (index) => -45 - (index * 31) % 113,
      rotation: (index) => (index % 2 === 0 ? -1 : 1) * (90 + index * 13),
      duration: 0.48,
      ease: "power2.out",
    }).to(pieces, {
      opacity: 0,
      y: "+=110",
      rotation: "+=100",
      duration: 0.8,
      ease: "power2.in",
    });

    return () => {
      burst.kill();
    };
  }, [isRevealed]);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "/assets/canva/MAHb02kwKyo.png";

    const drawOverlayText = () => {
      ctx.save();
      // Subtle center double-heart mark
      ctx.strokeStyle = "rgba(79, 24, 19, 0.72)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      const cx = width / 2;
      const cy = height * 0.4;
      ctx.arc(cx - 10, cy, 11, Math.PI, 0, false);
      ctx.arc(cx + 10, cy, 11, Math.PI, 0, false);
      ctx.lineTo(cx, cy + 20);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = "#36120d";
      ctx.textAlign = "center";
      ctx.font = '600 18px "Libre Baskerville", Georgia, serif';
      ctx.fillText("SCRATCH TO REVEAL", cx, height * 0.72);
      ctx.restore();
    };

    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
      drawOverlayText();
    };
    img.onerror = () => {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#e5bc73");
      grad.addColorStop(0.5, "#f6db9c");
      grad.addColorStop(1, "#c89643");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      drawOverlayText();
    };
  }, []);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".scratch-divider-bloom", {
          opacity: 0,
          scaleX: 0.25,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            end: "top 58%",
            scrub: 1.0,
          },
        });

        gsap.from(".scratch-header-item", {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            end: "top 56%",
            scrub: 1.0,
          },
        });

        gsap.from(".scratch-card-frame", {
          opacity: 0,
          scale: 0.9,
          y: 40,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".scratch-card-frame",
            start: "top 94%",
            end: "top 56%",
            scrub: 1.05,
          },
        });

        gsap.from(".countdown-box", {
          opacity: 0,
          y: 34,
          scale: 0.86,
          rotation: -3,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".countdown-strip",
            start: "top 94%",
            end: "top 60%",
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

  const revealCard = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (prefersReducedMotion()) {
      canvas.style.opacity = "0";
      return;
    }
    gsap.to(canvas, {
      opacity: 0,
      duration: 0.55,
      ease: "power2.out",
    });
  }, [isRevealed]);

  const resetCard = () => {
    setIsRevealed(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    gsap.killTweensOf(canvas);
    gsap.set(canvas, { opacity: 1 });
    paintFoil();
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    // Check cleared ratio sparsely
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 32;
    for (let i = 3; i < imageData.length; i += 4 * step) {
      if (imageData[i] < 40) cleared++;
    }
    const totalSampled = imageData.length / (4 * step);
    if (cleared / totalSampled > 0.34) {
      revealCard();
    }
  };

  const countdownItems = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section
      id="scratch-reveal"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] py-12 sm:py-16 lg:py-20"
    >
      {/* Top-right rose corner: exact vertical mirror of HeroSection's bottom-right rose */}
      <img
        src="/assets/canva/MAHb0zewfks.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute top-0 right-0 z-10 w-36 -scale-y-100 select-none sm:w-48 md:w-56 lg:w-64"
      />

      <div
        className="relative z-10 mx-auto flex max-w-[430px] flex-col items-center px-5 text-center md:max-w-[760px] lg:max-w-[960px]"
        style={{ perspective: "900px" }}
      >
        <FlourishDivider
          src="/assets/canva/MAHb0yPxMMU.png"
          className="scratch-divider-bloom"
          widthClass="w-40 sm:w-48"
        />

        <h2 className="scratch-header-item mt-5 flex flex-wrap items-baseline justify-center gap-2.5 text-[#36120d]">
          <span className="font-serif-baskerville text-2xl font-normal sm:text-3xl md:text-4xl">
            Scratch to
          </span>
          <span className="font-script-vibes text-4xl text-[#821622] sm:text-5xl md:text-[3.4rem]">
            Reveal
          </span>
        </h2>

        <p className="scratch-header-item font-serif-baskerville mt-2 text-sm text-[#36120d] sm:text-base">
          A little surprise awaits you...
        </p>

        <FlourishDivider
          src="/assets/canva/MAHb06UQawM.png"
          className="scratch-divider-bloom mt-4"
          widthClass="w-36 sm:w-44"
        />

        {/* Interactive Gold-Foil Scratch Card */}
        <div
          ref={cardWrapRef}
          className="scratch-card-frame relative mt-6 w-full max-w-[330px] sm:max-w-[390px] md:max-w-[440px]"
        >
          {isRevealed && (
            <div ref={confettiRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
              {Array.from({ length: 32 }, (_, index) => (
                <span
                  key={index}
                  className={`absolute top-1/2 h-2.5 w-1.5 opacity-0 ${index % 3 === 0 ? "rounded-full" : "rounded-[1px]"}`}
                  style={{
                    left: index % 2 === 0 ? "32%" : "68%",
                    backgroundColor: ["#c89643", "#891725", "#e79aa5", "#efc775"][Math.floor(index / 2) % 4],
                  }}
                />
              ))}
            </div>
          )}
          <div className="relative aspect-[275/132] w-full overflow-hidden rounded-2xl border-2 border-[#c89643] bg-gradient-to-br from-[#fff9f0] via-[#f9ead4] to-[#f2d6b3] shadow-[0_12px_32px_rgba(84,35,21,0.12)]">
            {/* Revealed Surprise Underneath */}
            <div className="flex h-full w-full flex-col items-center justify-center px-5 py-3 text-center">
              <p className="font-serif-baskerville text-[11px] tracking-[0.22em] text-[#891725] uppercase sm:text-xs">
                Save the Date
              </p>
              <p className="font-serif-baskerville mt-1 text-xl leading-tight font-bold text-[#7b0f0f] sm:text-2xl">
                14 February 2027
              </p>
              <p className="font-serif-editorial mt-1 text-sm font-semibold text-[#542315] sm:text-base">
                V S Chellam Century Hall, Madurai
              </p>
            </div>

            {/* Interactive Canvas Foil Layer */}
            <canvas
              ref={canvasRef}
              width={550}
              height={264}
              aria-label="Scratch card covering wedding date surprise"
              onPointerDown={(e) => {
                isDrawingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (isDrawingRef.current) {
                  scratchAt(e.clientX, e.clientY);
                }
              }}
              onPointerUp={() => {
                isDrawingRef.current = false;
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
              }}
              className={`absolute inset-0 h-full w-full touch-none select-none ${
                isRevealed
                  ? "pointer-events-none cursor-default"
                  : "cursor-grab active:cursor-grabbing"
              }`}
            />

            {/* Decorative finger pointer hint before reveal */}
            {!isRevealed && (
              <img
                src="/assets/canva/MAHb00SR81U.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute right-4 bottom-2.5 h-auto w-9 opacity-85 sm:w-10"
              />
            )}
          </div>

          {/* Accessible fallback & reset control */}
          <div className="mt-3 flex items-center justify-center gap-4">
            {!isRevealed ? (
              <button
                type="button"
                onClick={revealCard}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#c89643]/60 bg-[#fff7eb] px-4 py-1.5 font-serif-baskerville text-xs text-[#542315] transition-colors hover:bg-[#f6e4ca] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
              >
                <Sparkles
                  className="h-3.5 w-3.5 text-[#9f6826]"
                  aria-hidden="true"
                />
                <span>Tap to Reveal Date</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={resetCard}
                className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#c89643]/60 bg-[#fff7eb] px-4 py-1.5 font-serif-baskerville text-xs text-[#542315] transition-colors hover:bg-[#f6e4ca] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
              >
                <RotateCcw
                  className="h-3.5 w-3.5 text-[#9f6826]"
                  aria-hidden="true"
                />
                <span>Scratch Again</span>
              </button>
            )}
          </div>
        </div>

        <FlourishDivider
          src="/assets/canva/MAHb030kp58.png"
          className="mt-5"
          widthClass="w-52 sm:w-64"
        />

        {/* 4-Card Countdown Timer matching MAHb087prno */}
        <div
          aria-label="Wedding countdown"
          className="countdown-strip mt-8 grid w-full max-w-[350px] grid-cols-4 gap-2.5 sm:max-w-[480px] sm:gap-4 md:max-w-[560px] md:gap-5"
        >
          {countdownItems.map((item) => (
            <div
              key={item.label}
              className="countdown-box flex flex-col items-center"
            >
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-[#d6b384] bg-[#fbf4ec] shadow-[0_6px_18px_rgba(84,35,21,0.06)]">
                <span className="font-serif-editorial tabular-nums text-2xl font-normal text-[#891725] sm:text-4xl md:text-[2.6rem]">
                  {item.value}
                </span>
              </div>
              <span className="font-serif-baskerville mt-2 text-[10px] tracking-[0.16em] text-[#6d7a4f] uppercase sm:text-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
