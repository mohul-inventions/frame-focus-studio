import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const NAV_ITEMS = [
  { label: 'Story', href: '#storytelling' },
  { label: 'Collections', href: '#collections' },
  { label: 'The Craft', href: '#craft' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Enquire', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#C5A46D]/15 bg-[#080808]/85 py-3.5 backdrop-blur-md'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            className="group flex items-center gap-3 text-[#F5F2EC] no-underline"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#C5A46D] transition-transform duration-300 group-hover:scale-150" />
            <span className="font-display text-lg tracking-[0.22em] md:text-xl">
              FRAME <span className="text-[#C5A46D]">/</span> FOCUS
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-xs tracking-[0.22em] text-[#F5F2EC]/70 uppercase transition-colors hover:text-[#C5A46D]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <MagneticButton
              asAnchor
              href="#contact"
              className="hidden border border-[#C5A46D]/50 px-5 py-2 font-sans text-[11px] tracking-[0.22em] text-[#F5F2EC] uppercase transition-colors hover:bg-[#C5A46D] hover:text-[#080808] sm:inline-flex"
            >
              Book Session
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F2EC]/15 text-[#F5F2EC] lg:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress */}
        <div className="absolute right-0 bottom-0 left-0 h-[1px] bg-[#F5F2EC]/5">
          <div
            className="h-full bg-[#C5A46D] transition-[width] duration-75"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808]/98 px-8 pt-28 pb-12 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-6">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 border-b border-[#F5F2EC]/10 pb-4 font-display text-3xl text-[#F5F2EC]"
              >
                <span className="font-sans text-xs tracking-widest text-[#C5A46D]">
                  0{i + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="space-y-2 text-xs tracking-[0.2em] text-[#F5F2EC]/60 uppercase">
            <p className="text-[#C5A46D]">Every Frame Has A Feeling.</p>
            <p>Chennai · Madurai · Coimbatore · Pondicherry</p>
          </div>
        </div>
      )}
    </>
  );
};
