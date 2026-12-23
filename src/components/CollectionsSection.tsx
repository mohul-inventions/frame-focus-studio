import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, PORTFOLIO_PHOTOS, type CollectionCategory, type PhotoAsset } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface CollectionsSectionProps {
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  onOpenLightbox,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.collection-card-reveal').forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.3, y: 40 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 45%',
              scrub: false,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleOpenCategory = (cat: CollectionCategory) => {
    const list = cat.gallery.length > 0 ? cat.gallery : PORTFOLIO_PHOTOS;
    const idx = PORTFOLIO_PHOTOS.findIndex((p) => p.category === cat.title);
    if (cat.gallery.length > 0) {
      onOpenLightbox(list, 0);
    } else {
      onOpenLightbox(PORTFOLIO_PHOTOS, idx >= 0 ? idx : 0);
    }
  };

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative bg-[#080808] py-20 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#C5A46D]/20 pb-10 md:mb-20 md:flex-row md:items-end md:gap-8 md:pb-12">
          <div>
            <span className="font-sans text-xs tracking-[0.35em] text-[#C5A46D] uppercase">
              Curated Disciplines · Tamil Nadu
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#F5F2EC] sm:text-6xl">
              Our Photography <span className="italic text-[#C5A46D]">Collections</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#F5F2EC]/65">
            Eight distinct visual worlds—from sacred temple muhurthams and Kanchipuram bridal couture to intimate studio portraiture.
          </p>
        </div>

        {/* Large Photographic Editorial Experiences */}
        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-10 md:gap-y-24">
          {COLLECTIONS.map((cat, index) => {
            const isHovered = hoveredId === cat.id;
            const isOffset = index % 2 === 1;

            return (
              <article
                key={cat.id}
                onMouseEnter={() => setHoveredId(cat.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleOpenCategory(cat)}
                data-cursor="VIEW"
                className={`collection-card-reveal group cursor-pointer ${
                  isOffset ? 'md:mt-16' : ''
                }`}
              >
                {/* Stacked Image Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F5F2EC]/10 bg-[#171717]">
                  {/* Secondary Stacked Photo (reveals subtly on hover) */}
                  <img
                    src={cat.secondaryUrl}
                    alt={`${cat.title} secondary preview`}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      isHovered ? 'scale-105 opacity-100' : 'scale-110 opacity-0'
                    }`}
                  />
                  {/* Primary Cover Photo */}
                  <img
                    src={cat.coverUrl}
                    alt={cat.title}
                    loading="lazy"
                    className={`relative z-10 h-full w-full object-cover transition-all duration-700 ease-out ${
                      isHovered
                        ? 'scale-105 opacity-30 brightness-75'
                        : 'scale-100 opacity-100 brightness-90'
                    }`}
                  />

                  {/* Gradient Overlay */}
                  <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />

                  {/* Top Index & Location Pill */}
                  <div className="absolute top-4 right-4 left-4 z-30 flex items-center justify-between gap-2 sm:top-5 sm:right-5 sm:left-5">
                    <span className="font-sans text-xs tracking-[0.24em] text-[#C5A46D] sm:tracking-[0.28em]">
                      {cat.index}
                    </span>
                    <span className="max-w-[75%] truncate border border-[#F5F2EC]/20 bg-[#080808]/75 px-2.5 py-1 font-sans text-[9px] tracking-[0.16em] text-[#F5F2EC]/80 uppercase backdrop-blur-sm transition-colors group-hover:border-[#C5A46D]/60 sm:px-3 sm:text-[10px] sm:tracking-[0.2em]">
                      {cat.location}
                    </span>
                  </div>

                  {/* Bottom Overlay Content */}
                  <div className="absolute right-4 bottom-4 left-4 z-30 sm:right-6 sm:bottom-6 sm:left-6">
                    <p className="font-sans text-[10px] tracking-[0.2em] text-[#C5A46D] uppercase transition-transform duration-500 group-hover:-translate-y-1 sm:text-[11px] sm:tracking-[0.24em]">
                      {cat.tagline}
                    </p>
                    <div className="mt-1.5 flex items-end justify-between gap-3 sm:mt-2 sm:gap-4">
                      <h3 className="font-display text-2xl leading-tight text-[#F5F2EC] transition-transform duration-500 group-hover:-translate-y-1 sm:text-4xl">
                        {cat.title}
                      </h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A46D]/50 text-[#C5A46D] transition-all duration-300 group-hover:bg-[#C5A46D] group-hover:text-[#080808] sm:h-10 sm:w-10">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Caption Below */}
                <p className="mt-5 font-sans text-sm leading-relaxed text-[#F5F2EC]/65">
                  {cat.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
