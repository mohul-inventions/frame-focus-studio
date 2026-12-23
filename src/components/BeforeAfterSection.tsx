import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { MEDIA } from '../data/media';

export const BeforeAfterSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
    if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
  };

  return (
    <section className="relative bg-[#080808] py-20 md:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end md:gap-6">
          <div>
            <span className="font-sans text-xs tracking-[0.35em] text-[#C5A46D] uppercase">
              Color Science & Retouching · Example Demo
            </span>
            <h2 className="mt-3 font-display text-4xl text-[#F5F2EC] sm:text-5xl">
              From Raw Sensor To <span className="italic text-[#C5A46D]">Cinema Grade</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#F5F2EC]/65">
            Drag the comparison slider to inspect how our bespoke filmic LUTs, skin-tone calibration, and micro-contrast grading transform a flat RAW capture.
          </p>
        </div>

        {/* Comparison Stage */}
        <div
          ref={containerRef}
          data-cursor="DRAG"
          role="slider"
          tabIndex={0}
          aria-label="Before and after color grading comparison slider"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative mx-auto aspect-[4/3] w-full max-w-5xl cursor-ew-resize select-none overflow-hidden border border-[#C5A46D]/25 bg-[#171717] touch-none sm:aspect-[16/10]"
        >
          {/* AFTER: Professionally Graded Editorial Image */}
          <img
            src={MEDIA.tamilCeremonyMain}
            alt="Professionally edited and color-graded wedding photograph example"
            loading="lazy"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover contrast-[1.12] saturate-[1.18] brightness-[1.03]"
          />

          {/* BEFORE: Flat Unedited RAW Profile */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={MEDIA.tamilCeremonyMain}
              alt="Original unedited RAW camera profile example"
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover brightness-[0.9] contrast-[0.78] saturate-[0.68] sepia-[0.06]"
            />
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute top-3 left-3 border border-[#F5F2EC]/25 bg-[#080808]/80 px-2.5 py-1 font-sans text-[9px] tracking-[0.16em] text-[#F5F2EC]/80 uppercase backdrop-blur-sm sm:top-5 sm:left-5 sm:px-3.5 sm:py-1.5 sm:text-[10px] sm:tracking-[0.22em]">
            Original RAW (Demo)
          </div>
          <div className="pointer-events-none absolute top-3 right-3 border border-[#C5A46D]/50 bg-[#080808]/80 px-2.5 py-1 font-sans text-[9px] tracking-[0.16em] text-[#C5A46D] uppercase backdrop-blur-sm sm:top-5 sm:right-5 sm:px-3.5 sm:py-1.5 sm:text-[10px] sm:tracking-[0.22em]">
            Cinema Graded (Demo)
          </div>

          {/* Divider Line & Handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-[1.5px] bg-[#C5A46D]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C5A46D] bg-[#080808]/90 text-[#C5A46D] shadow-xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Bottom live telemetry */}
          <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-center justify-between font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/65 uppercase">
            <span>Split: {Math.round(position)}%</span>
            <span className="hidden sm:inline">14-Bit RAW · Kodachrome Warmth LUT</span>
          </div>
        </div>
      </div>
    </section>
  );
};
