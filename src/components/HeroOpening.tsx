import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { MEDIA } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

export const HeroOpening: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const shutterRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [shutterDone, setShutterDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setShutterDone(true);
      return;
    }

    const ctx = gsap.context(() => {
      // Initial opening sequence: dark screen -> subtle shutter iris -> brand -> video -> headline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => setShutterDone(true),
      });

      tl.fromTo(
        '.shutter-blade',
        { scale: 1.25, opacity: 0.95 },
        { scale: 0, opacity: 0, duration: 1.15, stagger: 0.04, ease: 'power4.inOut' },
        0.2
      )
        .fromTo(
          '.hero-brand-reveal',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          0.55
        )
        .fromTo(
          mediaWrapRef.current,
          { opacity: 0, scale: 1.14 },
          { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' },
          0.75
        )
        .fromTo(
          '.hero-line-reveal',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, stagger: 0.14 },
          1.05
        )
        .fromTo(
          '.hero-explore',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          1.55
        );

      // Scroll-synchronized camera zoom + parallax fade
      gsap.to(mediaWrapRef.current, {
        scale: 1.24,
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -16,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* Cinematic Portrait / Wedding Video Layer */}
      <div
        ref={mediaWrapRef}
        className="absolute inset-0 will-change-transform"
        style={{ opacity: 0 }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={MEDIA.tamilCeremonyMain}
          className="h-full w-full object-cover object-center brightness-[0.55] contrast-[1.08]"
        >
          <source src={MEDIA.videoHeroWedding} type="video/webm" />
        </video>
        {/* Luxury vignette & warm obsidian gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/35 to-[#080808]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#080808_95%)]" />
      </div>

      {/* Mechanical Camera Shutter Opening Overlay */}
      {!shutterDone && (
        <div
          ref={shutterRef}
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-transparent"
          aria-hidden="true"
        >
          <div className="relative flex h-64 w-64 items-center justify-center">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <div
                key={deg}
                className="shutter-blade absolute h-40 w-40 origin-center border border-[#C5A46D]/30 bg-[#080808]"
                style={{
                  transform: `rotate(${deg}deg) translate(28px, 28px)`,
                }}
              />
            ))}
            <div className="shutter-blade h-16 w-16 rounded-full border border-[#C5A46D]/60" />
          </div>
        </div>
      )}

      {/* Viewfinder corner reticles */}
      <div className="pointer-events-none absolute inset-6 z-10 hidden md:block" aria-hidden="true">
        <div className="absolute top-0 left-0 h-6 w-6 border-t border-l border-[#C5A46D]/45" />
        <div className="absolute top-0 right-0 h-6 w-6 border-t border-r border-[#C5A46D]/45" />
        <div className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-[#C5A46D]/45" />
        <div className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-[#C5A46D]/45" />
      </div>

      {/* Hero Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-5 pt-24 pb-12 text-center sm:px-6 sm:pt-20 sm:pb-0"
      >
        <div className="hero-brand-reveal mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
          <span className="h-[1px] w-5 bg-[#C5A46D]/60 sm:w-10" />
          <span className="font-sans text-[10px] tracking-[0.24em] text-[#C5A46D] uppercase sm:text-xs sm:tracking-[0.38em]">
            FRAME / FOCUS · TAMIL NADU
          </span>
          <span className="h-[1px] w-5 bg-[#C5A46D]/60 sm:w-10" />
        </div>

        <h1 className="hero-line-reveal font-display text-[1.95rem] leading-[1.12] font-normal tracking-[-0.01em] text-[#F5F2EC] sm:text-5xl md:text-7xl lg:text-[5.25rem]">
          WE DON&apos;T JUST TAKE PHOTOGRAPHS.
          <span className="mt-2 block italic text-[#C5A46D]">
            WE CAPTURE FEELINGS.
          </span>
        </h1>

        <p className="hero-line-reveal mt-6 max-w-md font-sans text-xs leading-relaxed tracking-[0.14em] text-[#F5F2EC]/75 uppercase sm:mt-8 sm:max-w-xl sm:text-sm md:text-base">
          Stories frozen in time. Emotions beyond the frame.
        </p>

        <a
          href="#storytelling"
          className="hero-explore group mt-10 inline-flex flex-col items-center gap-3 text-[#F5F2EC]/70 transition-colors hover:text-[#C5A46D] sm:mt-14"
        >
          <span className="font-sans text-[11px] tracking-[0.32em] uppercase">
            Explore Our World
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A46D]/40 transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#C5A46D]">
            <ArrowDown className="h-4 w-4 text-[#C5A46D]" />
          </span>
        </a>
      </div>
    </section>
  );
};
