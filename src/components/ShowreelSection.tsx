import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Film, Volume2, VolumeX } from 'lucide-react';
import { MEDIA } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

const REELS = [
  {
    id: 'wedding-film',
    label: '01 · Wedding Cinema',
    title: 'Sacred Vows & Celebrations',
    video: MEDIA.videoHeroWedding,
    poster: MEDIA.tamilCeremonyMain,
  },
  {
    id: 'temple-heritage',
    label: '02 · Thanjavur Heritage',
    title: 'Brihadisvara Classical Motion',
    video: MEDIA.videoThanjavurDance,
    poster: MEDIA.maduraiTemple01,
  },
  {
    id: 'mehendi-candid',
    label: '03 · Candid Expressions',
    title: 'Mehendi & Joyful Moments',
    video: MEDIA.videoMehendiExpressions,
    poster: MEDIA.brideJoy,
  },
  {
    id: 'sangeet-lights',
    label: '04 · Evening Reception',
    title: 'Music, Lights & Movement',
    video: MEDIA.videoCelebrationPart2,
    poster: MEDIA.candid01,
  },
];

export const ShowreelSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        videoBoxRef.current,
        { clipPath: 'inset(10% 8% 10% 8%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 20%',
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        '.showreel-headline',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = REELS[activeIndex];

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative bg-[#171717] py-24 md:py-36"
    >
      <div className="mx-auto mb-12 max-w-7xl px-6 md:px-12">
        <div className="showreel-headline flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.35em] text-[#C5A46D] uppercase">
              <Film className="h-3.5 w-3.5" />
              Motion Picture Showreel
            </span>
            <h2 className="mt-3 font-display text-4xl text-[#F5F2EC] sm:text-6xl">
              THE WORLD THROUGH <span className="italic text-[#C5A46D]">OUR LENS.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="inline-flex w-fit items-center gap-2.5 border border-[#C5A46D]/40 px-4 py-2 font-sans text-xs tracking-[0.2em] text-[#F5F2EC] uppercase transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{muted ? 'Unmute Ambient' : 'Mute Audio'}</span>
          </button>
        </div>
      </div>

      {/* Full-Width Cinema Stage */}
      <div
        ref={videoBoxRef}
        data-cursor="PLAY"
        className="relative mx-auto aspect-[4/3] max-h-[82vh] w-full overflow-hidden bg-[#080808] sm:aspect-[16/9]"
      >
        <video
          key={current.id}
          autoPlay
          muted={muted}
          loop
          playsInline
          poster={current.poster}
          className="h-full w-full object-cover brightness-[0.68]"
        >
          <source src={current.video} type="video/webm" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />

        {/* Overlay Reel Title */}
        <div className="pointer-events-none absolute right-5 bottom-5 left-5 z-10 sm:bottom-8 sm:left-6 md:bottom-12 md:left-12">
          <span className="font-sans text-[10px] tracking-[0.24em] text-[#C5A46D] uppercase sm:text-xs sm:tracking-[0.28em]">
            {current.label}
          </span>
          <h3 className="mt-1.5 font-display text-2xl text-[#F5F2EC] sm:mt-2 sm:text-3xl md:text-5xl">
            {current.title}
          </h3>
        </div>
      </div>

      {/* Reel Chapter Switcher */}
      <div className="mx-auto mt-6 grid max-w-7xl grid-cols-1 gap-3 px-5 sm:mt-8 sm:grid-cols-2 sm:px-6 md:grid-cols-4 md:px-12">
        {REELS.map((reel, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`border p-4 text-left transition-all ${
                active
                  ? 'border-[#C5A46D] bg-[#080808] text-[#F5F2EC]'
                  : 'border-[#F5F2EC]/10 bg-[#080808]/40 text-[#F5F2EC]/60 hover:border-[#C5A46D]/40 hover:text-[#F5F2EC]'
              }`}
            >
              <span className="block font-sans text-[10px] tracking-[0.24em] text-[#C5A46D] uppercase">
                {reel.label}
              </span>
              <span className="mt-1 block font-display text-base md:text-lg">
                {reel.title}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
