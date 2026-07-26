import React, { useEffect, useRef } from 'react';
import { useCursor } from '../../context/CursorContext';

export const CustomCursor: React.FC = () => {
  const { cursorState, cursorText, isMobile } = useCursor();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isMobile) return;

    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId: number;
    const render = () => {
      // Smooth lerp for outer ring
      pos.x += (mouse.x - pos.x) * 0.18;
      pos.y += (mouse.y - pos.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  const isExpanded = ['view', 'drag', 'explore', 'hover'].includes(cursorState) || !!cursorText;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Small center dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-2 w-2 -ml-1 -mt-1 rounded-full bg-[#ff3b00] transition-opacity duration-300 ${
          isExpanded ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Outer interactive dynamic ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 -ml-6 -mt-6 flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
          cursorState === 'view'
            ? 'h-20 w-20 -ml-10 -mt-10 bg-[#ff3b00] border-[#ff3b00] text-black shadow-lg shadow-[#ff3b00]/30 scale-100'
            : cursorState === 'drag'
            ? 'h-16 w-16 -ml-8 -mt-8 bg-white border-white text-black scale-100'
            : cursorState === 'explore'
            ? 'h-20 w-20 -ml-10 -mt-10 bg-[#09090b]/90 border-[#ff3b00] text-[#ff3b00] backdrop-blur-md scale-100'
            : cursorState === 'hover'
            ? 'h-14 w-14 -ml-7 -mt-7 border-[#ff3b00] bg-[#ff3b00]/10 scale-110'
            : cursorState === 'text'
            ? 'h-10 w-2 -ml-1 -mt-5 rounded-sm bg-[#ff3b00] border-none'
            : 'h-12 w-12 border-white/30 bg-transparent'
        }`}
        style={{ willChange: 'transform' }}
      >
        {cursorText && (
          <span
            ref={textRef}
            className="text-[10px] font-extrabold tracking-widest uppercase text-center px-1 font-display"
          >
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
};
