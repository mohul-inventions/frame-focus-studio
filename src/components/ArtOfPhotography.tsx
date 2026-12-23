import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Aperture, Camera, Sparkles } from 'lucide-react';
import { MEDIA } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

const CRAFT_CHAPTERS = [
  {
    step: '01',
    lighting: 'Natural Dawn & Rim Light',
    gear: 'Sony Alpha 1 · 85mm f/1.4 GM',
    detail:
      'Ultra-fast prime glass isolates the subject in razor-sharp clarity while melting busy mandapam backgrounds into liquid gold.',
    image: MEDIA.cameraD850,
  },
  {
    step: '02',
    lighting: 'Sculpted Chiaroscuro Studio',
    gear: 'Hasselblad X2D 100C · 90mm f/2.5V',
    detail:
      '16-bit medium-format color depth preserves every thread of Kanchipuram zari and authentic South Indian skin undertones.',
    image: MEDIA.macroLens,
  },
  {
    step: '03',
    lighting: 'Warm Tungsten & Brass Diya',
    gear: 'Profoto B10X · Cinema Diffusion',
    detail:
      'Off-camera feathering balances sacred oil-lamp glow with crisp directional fill—never harsh, never artificial.',
    image: MEDIA.cameraTripod,
  },
];

export const ArtOfPhotography: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.33) setActiveChapter(0);
            else if (p < 0.66) setActiveChapter(1);
            else setActiveChapter(2);
          },
        });
      });

      gsap.fromTo(
        '.craft-parallax-text',
        { y: 30 },
        {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = CRAFT_CHAPTERS[activeChapter];

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#171717] py-20 lg:flex lg:min-h-screen lg:items-center lg:py-0"
    >
      {/* Dynamic Lighting Wash */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            activeChapter === 0
              ? 'radial-gradient(circle at 25% 40%, rgba(197,164,109,0.14), transparent 60%)'
              : activeChapter === 1
                ? 'radial-gradient(circle at 75% 30%, rgba(245,242,236,0.09), transparent 55%)'
                : 'radial-gradient(circle at 40% 70%, rgba(197,164,109,0.2), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        {/* Left Side: Large Cinematic Video + Camera Gear Transitions */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C5A46D]/25 bg-[#080808] shadow-2xl">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={MEDIA.cameraD850}
              className="h-full w-full object-cover brightness-[0.65] contrast-[1.08]"
            >
              <source src={MEDIA.videoThanjavurDance} type="video/webm" />
            </video>

            {/* Layered Camera Craft Inset */}
            <div className="absolute right-3 bottom-3 left-3 flex items-center gap-3 border border-[#F5F2EC]/15 bg-[#080808]/88 p-3 backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-4 sm:gap-4 sm:p-4">
              <img
                src={current.image}
                alt={current.gear}
                loading="lazy"
                className="h-12 w-14 shrink-0 border border-[#C5A46D]/30 object-cover sm:h-16 sm:w-20"
              />
              <div className="min-w-0">
                <span className="block font-sans text-[9px] tracking-[0.22em] text-[#C5A46D] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                  Active Rig · {current.step}
                </span>
                <p className="truncate font-display text-base text-[#F5F2EC] sm:text-lg">
                  {current.gear}
                </p>
                <p className="truncate font-sans text-[11px] text-[#F5F2EC]/60 sm:text-xs">
                  {current.lighting}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Animated Editorial Text + Equipment Reveals */}
        <div className="craft-parallax-text lg:col-span-6">
          <span className="font-sans text-xs tracking-[0.35em] text-[#C5A46D] uppercase">
            The Art of Photography
          </span>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-[#F5F2EC] sm:text-5xl">
            BEHIND EVERY BEAUTIFUL FRAME IS A{' '}
            <span className="italic text-[#C5A46D]">STORY WAITING TO BE TOLD.</span>
          </h2>

          {/* Interactive / Scroll-Driven Craft Steps */}
          <div className="mt-10 space-y-5">
            {CRAFT_CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeChapter;
              return (
                <button
                  key={ch.step}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`w-full border-l-2 py-3 pl-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#C5A46D] bg-[#080808]/45 opacity-100'
                      : 'border-[#F5F2EC]/15 opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.22em] text-[#C5A46D] uppercase">
                      {idx === 0 && <Camera className="h-3.5 w-3.5" />}
                      {idx === 1 && <Aperture className="h-3.5 w-3.5" />}
                      {idx === 2 && <Sparkles className="h-3.5 w-3.5" />}
                      {ch.lighting}
                    </span>
                    <span className="font-sans text-xs text-[#F5F2EC]/40">{ch.step}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl text-[#F5F2EC]">{ch.gear}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#F5F2EC]/70">
                    {ch.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
