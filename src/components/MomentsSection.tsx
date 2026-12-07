import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { weddingPhotos } from '../lib/weddingPhotos';
import { gsap } from '../lib/gsap';

interface MomentPhoto {
  id: string;
  position: string;
  caption: string;
  landscape?: boolean;
}

const GALLERY: MomentPhoto[] = [
  { id: 'gallery-05', position: '78% 50%', caption: 'A quiet moment together', landscape: true },
  { id: 'gallery-01', position: '50% 52%', caption: 'A moment together' },
  { id: 'gallery-02', position: '50% 25%', caption: 'Making memories together' },
  { id: 'gallery-03', position: '50% 29%', caption: 'An everyday memory' },
  { id: 'gallery-04', position: '50% 28%', caption: 'Together for the occasion' },
];

const FAVORITES: MomentPhoto[] = [
  { id: 'marathon', position: '50% 43%', caption: 'we never thought this marathon going to be lifetime run😊' },
  { id: 'first-meeting', position: '50% 55%', caption: 'Our first meeting at her home town - can’t say it’s a professional or personal meeting 😃' },
  { id: 'independence-day', position: '50% 49%', caption: 'Both are in an Independence Day Celebration but secretly we know we both are dependent 😊' },
];

function PhotoCard({ photo, onOpen, showCaption = false }: {
  photo: MomentPhoto;
  onOpen: (photo: MomentPhoto) => void;
  showCaption?: boolean;
}) {
  return (
    <figure data-gallery-reveal className={`rounded-[1.5rem] border border-[#c89643]/50 bg-[#fff9f2] p-2 shadow-[0_12px_32px_#64203614] sm:p-3 ${photo.landscape ? 'sm:col-span-2' : ''}`}>
      <button
        type="button"
        onClick={() => onOpen(photo)}
        aria-label={`Enlarge photo: ${photo.caption}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[1rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]"
      >
        <img
          src={weddingPhotos[photo.id]}
          alt="Kannadasan and Kanmani"
          loading="lazy"
          decoding="async"
          style={{ objectPosition: photo.position }}
          className={`block w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025] ${photo.landscape ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}
        />
        <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-[#fff9f2]/95 text-[#76061d] shadow-sm">
          <Maximize2 className="size-4" />
        </span>
      </button>
      {showCaption && (
        <figcaption className="px-3 pt-4 pb-3 font-serif-editorial text-lg leading-relaxed text-[#76061d]">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function MomentsSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<MomentPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const galleryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', (context) => {
      const cards = galleryRef.current?.querySelectorAll('[data-gallery-reveal]');
      if (!cards || typeof IntersectionObserver === 'undefined') return;

      const observer = new IntersectionObserver((entries) => {
        const visibleCards = entries.filter((entry) => entry.isIntersecting);
        if (!visibleCards.length) return;
        visibleCards.forEach((entry) => observer.unobserve(entry.target));
        context.add(() => {
          gsap.from(visibleCards.map((entry) => entry.target), {
            y: 34,
            opacity: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          });
        });
      }, { threshold: 0.12 });

      cards.forEach((card) => observer.observe(card));
      return () => observer.disconnect();
    });
    return () => motion.revert();
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedPhoto || !dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPhoto]);

  return (
    <section ref={galleryRef} id="moments" aria-labelledby="moments-title" className="bg-gradient-to-b from-[#f9e8d9] via-[#fbefe6] to-[#f9e8d9] px-3 py-16 text-center sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1040px]">
        <p className="font-serif-baskerville text-xs tracking-[0.28em] text-[#76061d] uppercase">Captured Moments</p>
        <h2 id="moments-title" className="mt-4 font-serif-baskerville text-4xl text-[#321b0f] sm:text-5xl">
          Moments of <span className="font-script-vibes text-6xl text-[#800b1f] sm:text-7xl">Love</span>
        </h2>
        <p className="mt-3 font-serif-editorial text-lg text-[#521818]">Every picture tells a little piece of our story.</p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 sm:gap-6">
          {GALLERY.filter(({ id }) => weddingPhotos[id]).map((photo) => (
            <PhotoCard key={photo.id} photo={photo} onOpen={setSelectedPhoto} />
          ))}
        </div>

        <h3 className="mt-14 border-t border-[#c89643]/40 pt-10 font-script-vibes text-5xl text-[#76061d] sm:text-6xl">
          Our Favorite Moments
        </h3>
        <div className="mt-7 grid gap-5 md:grid-cols-3 md:gap-6">
          {FAVORITES.filter(({ id }) => weddingPhotos[id]).map((photo) => (
            <PhotoCard key={photo.id} photo={photo} onOpen={setSelectedPhoto} showCaption />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Photo preview"
        onClose={() => setSelectedPhoto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedPhoto(null);
        }}
        className="m-auto max-h-[95dvh] w-[min(95vw,60rem)] rounded-2xl bg-[#fff9f2] p-3 text-[#521818] shadow-2xl backdrop:bg-[#2b1511]/85 sm:p-5"
      >
        {selectedPhoto && (
          <>
            <button type="button" autoFocus onClick={() => setSelectedPhoto(null)} aria-label="Close photo preview" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-[#76061d] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76061d]">
              <X className="size-5" />
            </button>
            <img src={weddingPhotos[selectedPhoto.id]} alt="Kannadasan and Kanmani" className="mx-auto max-h-[74dvh] max-w-full rounded-xl object-contain" />
            <p className="px-3 pt-3 font-serif-editorial text-lg">{selectedPhoto.caption}</p>
          </>
        )}
      </dialog>
    </section>
  );
}
