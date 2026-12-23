import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA, PORTFOLIO_PHOTOS, type PhotoAsset } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface StorytellingScenesProps {
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

const SCENE_A_TEXT = 'EVERY SILENT GLANCE HOLDS A LIFETIME.';

const SCENE_B_SLIDES = [
  {
    index: '01 / MUHURTHAM',
    title: 'Sacred Silk & Morning Gold',
    caption: 'When the nadhaswaram rises and time stands still inside the mandapam.',
    image: MEDIA.tamilWedding02,
  },
  {
    index: '02 / THE FLAME',
    title: 'Witnessed By Fire',
    caption: 'Warm brass diyas casting amber light across ancestral Kanchipuram weaves.',
    image: MEDIA.tamilDiya02,
  },
  {
    index: '03 / BLESSING',
    title: 'Generations In One Frame',
    caption: 'Hands trembling with joy, turmeric rice, and unspoken promises.',
    image: MEDIA.tamilWedding04,
  },
];

const HORIZONTAL_GALLERY: PhotoAsset[] = [
  PORTFOLIO_PHOTOS[0],
  PORTFOLIO_PHOTOS[1],
  PORTFOLIO_PHOTOS[3],
  PORTFOLIO_PHOTOS[4],
  PORTFOLIO_PHOTOS[6],
  PORTFOLIO_PHOTOS[10],
];

export const StorytellingScenes: React.FC<StorytellingScenesProps> = ({
  onOpenLightbox,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scene A refs
  const sceneARef = useRef<HTMLElement>(null);
  const sceneAImg1Ref = useRef<HTMLImageElement>(null);
  const sceneAImg2Ref = useRef<HTMLImageElement>(null);

  // Scene B refs
  const sceneBRef = useRef<HTMLElement>(null);

  // Scene C refs
  const sceneCRef = useRef<HTMLElement>(null);

  // Scene D refs
  const sceneDRef = useRef<HTMLElement>(null);
  const apertureCircleRef = useRef<HTMLDivElement>(null);

  // Scene E refs
  const sceneERef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // SCENE A: Slow zoom + character-by-character typography + crossfade to second photo
      const sceneATl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneARef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          scrub: 1,
        },
      });

      sceneATl
        .fromTo(sceneAImg1Ref.current, { scale: 1 }, { scale: 1.22, ease: 'none' }, 0)
        .fromTo(
          '.scene-a-char',
          { opacity: 0.12, y: 12 },
          { opacity: 1, y: 0, stagger: 0.02, ease: 'power2.out' },
          0.05
        )
        .fromTo(
          sceneAImg2Ref.current,
          { opacity: 0, scale: 1.12 },
          { opacity: 1, scale: 1.02, ease: 'none' },
          0.45
        );

      // SCENE B: Pinned background swap + mask reveal + independent foreground text
      mm.add('(min-width: 768px)', () => {
        const slides = gsap.utils.toArray<HTMLElement>('.scene-b-slide');
        const texts = gsap.utils.toArray<HTMLElement>('.scene-b-text');

        const tlB = gsap.timeline({
          scrollTrigger: {
            trigger: sceneBRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 0.8,
          },
        });

        slides.forEach((slide, i) => {
          if (i === 0) return;
          tlB.fromTo(
            slide,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' },
            i - 0.5
          );
          tlB.to(
            texts[i - 1],
            { opacity: 0, y: -30, duration: 0.4 },
            i - 0.5
          );
          tlB.fromTo(
            texts[i],
            { opacity: 0, y: 36 },
            { opacity: 1, y: 0, duration: 0.5 },
            i - 0.15
          );
        });
      });

      // SCENE C: Giant editorial heading with independent word movement & layered photo parallax
      gsap.to('.scene-c-word-1', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sceneCRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.scene-c-word-2', {
        xPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sceneCRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.scene-c-word-3', {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sceneCRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.scene-c-photo-fast', {
        yPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: sceneCRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.scene-c-photo-slow', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sceneCRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // SCENE D: Cinematic Camera Aperture Iris Transition
      const tlD = gsap.timeline({
        scrollTrigger: {
          trigger: sceneDRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 0.8,
        },
      });
      tlD
        .fromTo(
          apertureCircleRef.current,
          { clipPath: 'circle(8% at 50% 50%)' },
          { clipPath: 'circle(78% at 50% 50%)', ease: 'power2.inOut' },
          0
        )
        .fromTo(
          '.aperture-ring',
          { rotate: 0, scale: 0.85, opacity: 0.9 },
          { rotate: 90, scale: 1.5, opacity: 0.15, ease: 'none' },
          0
        );

      // SCENE E: Horizontal Photographic Gallery driven by vertical scroll
      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current;
        if (!track) return;
        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: sceneERef.current,
            start: 'top top',
            end: () => `+=${Math.abs(getScrollAmount())}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="storytelling" ref={containerRef} className="relative bg-[#080808]">
      {/* SCENE A: Full-screen portrait zoom + character-by-character typography + crossfade */}
      <section
        ref={sceneARef}
        className="relative flex min-h-[85svh] items-center justify-center overflow-hidden bg-[#080808] md:min-h-[115vh]"
      >
        <div className="absolute inset-0">
          <img
            ref={sceneAImg1Ref}
            src={MEDIA.southIndianBridal01}
            alt="South Indian bride portrait in Kanchipuram silk"
            loading="lazy"
            className="h-full w-full object-cover object-top brightness-[0.5]"
          />
          <img
            ref={sceneAImg2Ref}
            src={MEDIA.tamilDiya01}
            alt="Sacred Tamil Nadu wedding diya lamp"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 brightness-[0.45]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <p className="mb-5 font-sans text-[11px] tracking-[0.28em] text-[#C5A46D] uppercase sm:mb-6 sm:text-xs sm:tracking-[0.35em]">
            Chapter I · The Quiet Before The Vow
          </p>
          <h2 className="font-display text-[1.85rem] leading-[1.28] text-[#F5F2EC] sm:text-5xl md:text-6xl">
            {SCENE_A_TEXT.split(' ').map((word, wIdx, arr) => (
              <span key={wIdx} className="inline-block whitespace-nowrap">
                {word.split('').map((char, cIdx) => (
                  <span key={cIdx} className="scene-a-char inline-block">
                    {char}
                  </span>
                ))}
                {wIdx < arr.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
          </h2>
        </div>
      </section>

      {/* SCENE B: Pinned Masking Background Swap (Desktop) + Clean Stacked Cards (Mobile) */}
      <section
        ref={sceneBRef}
        className="relative w-full overflow-hidden bg-[#080808] md:min-h-screen"
      >
        {/* Mobile stacked chapters */}
        <div className="space-y-10 px-5 py-16 md:hidden">
          {SCENE_B_SLIDES.map((slide) => (
            <article
              key={slide.index}
              className="overflow-hidden border border-[#F5F2EC]/10 bg-[#171717]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center brightness-[0.8]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <span className="font-sans text-[10px] tracking-[0.28em] text-[#C5A46D] uppercase">
                  Chapter II · {slide.index}
                </span>
                <h3 className="mt-2 font-display text-2xl leading-tight text-[#F5F2EC]">
                  {slide.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#F5F2EC]/75">
                  {slide.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop pinned mask reveal */}
        <div className="relative hidden h-screen w-full md:block">
          {SCENE_B_SLIDES.map((slide, idx) => (
            <div
              key={slide.index}
              className="scene-b-slide absolute inset-0"
              style={{
                zIndex: idx + 1,
                clipPath: 'inset(0% 0% 0% 0%)',
              }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                loading="lazy"
                className="h-full w-full object-cover object-center brightness-[0.42]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/45 to-transparent" />
            </div>
          ))}

          {/* Foreground independent text */}
          <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-12">
            <div className="relative w-full max-w-xl">
              {SCENE_B_SLIDES.map((slide, idx) => (
                <div
                  key={slide.index}
                  className={`scene-b-text ${
                    idx === 0 ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'
                  }`}
                >
                  <span className="font-sans text-xs tracking-[0.32em] text-[#C5A46D] uppercase">
                    Chapter II · {slide.index}
                  </span>
                  <h3 className="mt-4 font-display text-6xl leading-tight text-[#F5F2EC]">
                    {slide.title}
                  </h3>
                  <p className="mt-5 font-sans text-base leading-relaxed text-[#F5F2EC]/75">
                    {slide.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE C: Giant Editorial Typography + Interleaved Parallax Photographs */}
      <section
        ref={sceneCRef}
        className="relative overflow-hidden bg-[#080808] py-20 md:py-48"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <p className="mb-8 font-sans text-[11px] tracking-[0.28em] text-[#C5A46D] uppercase sm:mb-12 sm:text-xs sm:tracking-[0.35em]">
            Chapter III · Visual Poetry
          </p>

          <div className="relative flex flex-col gap-8 md:gap-16">
            {/* Word 1 + photo */}
            <div className="relative flex flex-col gap-4 md:flex-row md:items-center">
              <h2 className="scene-c-word-1 relative z-10 font-display text-[12vw] leading-none tracking-tight text-[#F5F2EC] md:text-[10vw]">
                MOMENTS.
              </h2>
              <div className="scene-c-photo-fast relative z-0 aspect-[4/3] w-4/5 self-end overflow-hidden border border-[#C5A46D]/25 opacity-90 md:absolute md:right-24 md:-top-8 md:aspect-auto md:h-64 md:w-52 md:opacity-80">
                <img
                  src={MEDIA.brideJoy}
                  alt="Joyful South Indian bride"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Word 2 + photo */}
            <div className="relative flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-end">
              <div className="scene-c-photo-slow relative z-0 aspect-[16/10] w-5/6 self-start overflow-hidden border border-[#C5A46D]/25 opacity-90 md:absolute md:left-16 md:-top-10 md:aspect-auto md:h-64 md:w-80 md:opacity-85">
                <img
                  src={MEDIA.couple01}
                  alt="Indian wedding couple"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="scene-c-word-2 relative z-10 text-right font-display text-[12vw] leading-none italic tracking-tight text-[#C5A46D] md:text-[10vw]">
                EMOTIONS.
              </h2>
            </div>

            {/* Word 3 + photo */}
            <div className="relative flex flex-col gap-4 md:flex-row md:items-center">
              <h2 className="scene-c-word-3 relative z-10 font-display text-[12vw] leading-none tracking-tight text-[#F5F2EC] md:text-[10vw]">
                MEMORIES.
              </h2>
              <div className="scene-c-photo-fast relative z-20 aspect-[4/3] w-4/5 self-end overflow-hidden border border-[#C5A46D]/30 shadow-2xl md:absolute md:right-32 md:-bottom-10 md:aspect-auto md:h-60 md:w-72">
                <img
                  src={MEDIA.maduraiTemple01}
                  alt="Madurai Meenakshi Temple heritage"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE D: Cinematic Camera Aperture Lens Transition */}
      <section
        ref={sceneDRef}
        className="relative flex min-h-[70svh] items-center justify-center overflow-hidden bg-[#080808] md:min-h-[90vh]"
      >
        <div
          ref={apertureCircleRef}
          className="relative flex h-[62svh] w-full items-center justify-center overflow-hidden md:h-[80vh]"
          style={{ clipPath: 'circle(48% at 50% 50%)' }}
        >
          <img
            src={MEDIA.southIndianWedding02}
            alt="South Indian wedding ceremony revealed through camera aperture"
            loading="lazy"
            className="h-full w-full object-cover brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-[#080808]/35" />
          <div className="relative z-10 max-w-[17rem] px-4 text-center sm:max-w-xl md:max-w-3xl">
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#C5A46D] uppercase sm:text-xs sm:tracking-[0.35em]">
              Chapter IV · Through The Iris
            </span>
            <h3 className="mt-3 font-display text-2xl leading-snug text-[#F5F2EC] sm:mt-4 sm:text-4xl md:text-6xl">
              Focus Is How We Honour Truth.
            </h3>
          </div>
        </div>

        {/* Rotating SVG Lens Ring */}
        <svg
          className="aperture-ring pointer-events-none absolute h-56 w-56 text-[#C5A46D]/50 sm:h-72 sm:w-72 md:h-[420px] md:w-[420px]"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 6" />
          <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.8" />
          <polygon
            points="100,18 158,42 182,100 158,158 100,182 42,158 18,100 42,42"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </svg>
      </section>

      {/* SCENE E: Interactive Horizontal Photographic Gallery */}
      <section
        ref={sceneERef}
        className="relative overflow-hidden bg-[#080808] py-16 md:flex md:min-h-screen md:flex-col md:justify-center md:py-0"
      >
        <div className="mx-auto mb-8 w-full max-w-7xl px-5 sm:px-6 md:mb-10 md:px-12">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="font-sans text-[11px] tracking-[0.28em] text-[#C5A46D] uppercase sm:text-xs sm:tracking-[0.35em]">
                Chapter V · Exhibition Strip
              </span>
              <h2 className="mt-2 font-display text-3xl text-[#F5F2EC] md:text-5xl">
                A Moving Contact Sheet
              </h2>
            </div>
            <p className="font-sans text-[11px] tracking-[0.18em] text-[#F5F2EC]/60 uppercase md:text-xs md:tracking-[0.22em]">
              <span className="md:hidden">Swipe horizontally · Tap any frame</span>
              <span className="hidden md:inline">Scroll to traverse · Click any frame to inspect</span>
            </p>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:w-max md:snap-none md:gap-6 md:overflow-visible md:px-12 md:pb-0"
        >
          {HORIZONTAL_GALLERY.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              data-cursor="VIEW"
              onClick={() => onOpenLightbox(HORIZONTAL_GALLERY, idx)}
              className="group relative flex w-[80vw] shrink-0 snap-center flex-col text-left sm:w-[46vw] md:w-[34vw] lg:w-[28vw]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F5F2EC]/10 bg-[#171717]">
                <img
                  src={photo.url}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                <span className="absolute top-4 left-4 border border-[#C5A46D]/40 bg-[#080808]/75 px-3 py-1 font-sans text-[10px] tracking-[0.22em] text-[#C5A46D] uppercase backdrop-blur-sm">
                  {photo.category}
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-[#F5F2EC] transition-colors group-hover:text-[#C5A46D]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs tracking-[0.12em] text-[#F5F2EC]/55 uppercase">
                    {photo.location}
                  </p>
                </div>
                <span className="font-sans text-xs text-[#C5A46D]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
