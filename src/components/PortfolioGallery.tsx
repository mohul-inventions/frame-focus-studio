import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_PHOTOS, type PhotoAsset } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioGalleryProps {
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

const FILTERS = [
  'All',
  'Wedding Photography',
  'Pre-Wedding Photography',
  'Candid Photography',
  'Fashion Photography',
  'Portrait Photography',
];

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  onOpenLightbox,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_PHOTOS;
    return PORTFOLIO_PHOTOS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portfolio-item',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.015)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative bg-[#080808] py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Header & Filter Bar */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-[#F5F2EC]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-sans text-xs tracking-[0.35em] text-[#C5A46D] uppercase">
              Selected Works · 2024 – 2026
            </span>
            <h2 className="mt-3 font-display text-4xl text-[#F5F2EC] sm:text-6xl">
              Immersive <span className="italic text-[#C5A46D]">Portfolio</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const label = f.replace(' Photography', '');
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className={`border px-4 py-2 font-sans text-[11px] tracking-[0.2em] uppercase transition-all ${
                    active
                      ? 'border-[#C5A46D] bg-[#C5A46D] text-[#080808] font-medium'
                      : 'border-[#F5F2EC]/15 text-[#F5F2EC]/70 hover:border-[#C5A46D]/50 hover:text-[#F5F2EC]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overlapping Editorial Masonry Grid */}
        <div className="columns-1 gap-8 space-y-8 sm:columns-2 lg:columns-3">
          {filtered.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              data-cursor="VIEW"
              onClick={() => onOpenLightbox(filtered, idx)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="portfolio-item group relative block w-full break-inside-avoid overflow-hidden border border-[#F5F2EC]/10 bg-[#171717] text-left transition-transform duration-300 ease-out"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  photo.aspect === 'portrait'
                    ? 'aspect-[3/4]'
                    : photo.aspect === 'square'
                      ? 'aspect-square'
                      : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              </div>

              <div className="relative z-10 -mt-20 p-6">
                <span className="font-sans text-[10px] tracking-[0.26em] text-[#C5A46D] uppercase">
                  {photo.category.replace(' Photography', '')} · {photo.location}
                </span>
                <h3 className="mt-1.5 font-display text-2xl text-[#F5F2EC] transition-colors group-hover:text-[#C5A46D]">
                  {photo.title}
                </h3>
                <p className="mt-1 font-sans text-xs text-[#F5F2EC]/65">
                  {photo.camera} · {photo.lens}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
