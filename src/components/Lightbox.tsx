import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Camera, X } from 'lucide-react';
import type { PhotoAsset } from '../data/media';

interface LightboxProps {
  photos: PhotoAsset[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const photo = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex !== null) {
        onNavigate((currentIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft' && currentIndex !== null) {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && photo && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808]/96 p-4 backdrop-blur-xl md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[#F5F2EC]/10 pb-4">
            <div className="flex items-center gap-4">
              <span className="font-sans text-xs tracking-[0.25em] text-[#C5A46D] uppercase">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span className="hidden font-sans text-xs tracking-[0.2em] text-[#F5F2EC]/60 uppercase sm:inline">
                {photo.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-[#F5F2EC]/20 px-4 py-2 font-sans text-xs tracking-[0.2em] text-[#F5F2EC] uppercase transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Main stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-4">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F2EC]/20 bg-[#080808]/70 text-[#F5F2EC] transition hover:border-[#C5A46D] hover:text-[#C5A46D] md:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.img
              key={photo.id}
              src={photo.url}
              alt={photo.title}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[70vh] max-w-[88vw] object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F2EC]/20 bg-[#080808]/70 text-[#F5F2EC] transition hover:border-[#C5A46D] hover:text-[#C5A46D] md:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* EXIF & Caption bar */}
          <div className="flex flex-col justify-between gap-4 border-t border-[#F5F2EC]/10 pt-4 md:flex-row md:items-end">
            <div>
              <h3 className="font-display text-2xl text-[#F5F2EC] md:text-3xl">
                {photo.title}
              </h3>
              <p className="mt-1 font-sans text-sm text-[#F5F2EC]/65">{photo.subtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-sans text-xs tracking-[0.14em] text-[#F5F2EC]/60 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C5A46D]" />
                {photo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-[#C5A46D]" />
                {photo.camera} · {photo.lens}
              </span>
              <span className="text-[#C5A46D]">{photo.settings}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
