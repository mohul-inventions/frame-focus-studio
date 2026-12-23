import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MEDIA } from '../data/media';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const GrandExit: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exit-statement',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );

      gsap.to('.exit-float-left', {
        yPercent: -35,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to('.exit-float-right', {
        yPercent: -50,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative flex min-h-[85svh] flex-col justify-between overflow-hidden bg-[#080808] pt-24 pb-10 md:min-h-screen md:pt-32"
    >
      {/* Floating Photographs Drifting Into Darkness */}
      <div
        className="exit-float-left pointer-events-none absolute top-24 left-6 z-0 hidden h-64 w-48 overflow-hidden border border-[#C5A46D]/20 opacity-40 lg:block"
        aria-hidden="true"
      >
        <img
          src={MEDIA.tamilDiya03}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className="exit-float-right pointer-events-none absolute top-36 right-8 z-0 hidden h-72 w-56 overflow-hidden border border-[#C5A46D]/20 opacity-35 lg:block"
        aria-hidden="true"
      >
        <img
          src={MEDIA.southIndianBridal01}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Grand Final Statement */}
      <div className="exit-statement relative z-10 mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-6 text-center">
        <span className="font-sans text-xs tracking-[0.4em] text-[#C5A46D] uppercase">
          Fin · Frame / Focus
        </span>
        <h2 className="mt-6 font-display text-3xl leading-[1.12] text-[#F5F2EC] sm:text-6xl md:text-7xl">
          YOUR MOMENTS DESERVE TO BE{' '}
          <span className="italic text-[#C5A46D]">REMEMBERED.</span>
        </h2>
        <p className="mt-6 max-w-lg font-sans text-sm tracking-[0.18em] text-[#F5F2EC]/60 uppercase">
          Every Frame Has A Feeling.
        </p>

        <div className="mt-12">
          <MagneticButton
            asAnchor
            href="#contact"
            className="border border-[#C5A46D] bg-[#C5A46D] px-9 py-4 font-sans text-xs font-medium tracking-[0.26em] text-[#080808] uppercase transition hover:bg-[#d6b782]"
          >
            LET&apos;S CREATE YOUR STORY
          </MagneticButton>
        </div>
      </div>

      {/* Studio Branding & Footer */}
      <div className="relative z-10 mx-auto mt-24 w-full max-w-7xl border-t border-[#F5F2EC]/12 px-6 pt-10 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl tracking-[0.2em] text-[#F5F2EC]">
              FRAME <span className="text-[#C5A46D]">/</span> FOCUS
            </p>
            <p className="mt-2 font-sans text-xs tracking-[0.2em] text-[#C5A46D] uppercase">
              Every Frame Has A Feeling.
            </p>
          </div>

          <div className="space-y-2 font-sans text-xs text-[#F5F2EC]/65">
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#C5A46D]" />
              Alwarpet, Chennai · Madurai · Coimbatore, Tamil Nadu
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-[#C5A46D]" />
              +91 98400 12345
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#C5A46D]" />
              studio@framefocus.in
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919840012345?text=Vanakkam%20FRAME%20%2F%20FOCUS!%20I%20would%20like%20to%20enquire%20about%20a%20shoot."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-[#F5F2EC]/15 text-[#F5F2EC]/75 transition hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-[#F5F2EC]/15 text-[#F5F2EC]/75 transition hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
            <p className="font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/45 uppercase">
              Digital Experience by AI Creatives TN
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
