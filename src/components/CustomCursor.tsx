import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      if (el) {
        setLabel(el.getAttribute('data-cursor') || '');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      setPos({ x: curX, y: curY });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[95] hidden md:block"
      aria-hidden="true"
    >
      <div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-[#C5A46D]/60 transition-[width,height,background-color] duration-200 ease-out"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          width: active ? (label ? 76 : 44) : 20,
          height: active ? (label ? 76 : 44) : 20,
          backgroundColor: active && label ? 'rgba(197, 164, 109, 0.14)' : 'transparent',
          backdropFilter: active && label ? 'blur(4px)' : 'none',
        }}
      >
        {label ? (
          <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-[#F5F2EC] uppercase">
            {label}
          </span>
        ) : (
          <span className="h-1 w-1 rounded-full bg-[#C5A46D]" />
        )}
      </div>
    </div>
  );
};
