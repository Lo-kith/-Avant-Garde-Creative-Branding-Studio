import React, { useEffect, useRef } from 'react';
import { useCursor } from '../../context/CursorContext';
import { Flame } from 'lucide-react';

export const BrandPhilosophy: React.FC = () => {
  const { setCursor, resetCursor } = useCursor();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.gsap && window.ScrollTrigger && textRef.current) {
      const gsap = window.gsap;
      const lines = textRef.current.querySelectorAll('.philosophy-line');

      gsap.fromTo(
        lines,
        { scale: 0.9, opacity: 0.2, filter: 'blur(10px)' },
        {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 0.8,
          },
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center py-32 px-6 md:px-12 bg-[#08080a] border-t border-zinc-800/80 text-center overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,59,0,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#ff3b00]/10 border border-[#ff3b00]/30 text-xs font-mono text-[#ff3b00] uppercase mb-8">
          <Flame className="w-3.5 h-3.5" />
          <span>OUR CORE CREED</span>
        </div>

        <div
          ref={textRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter uppercase leading-[0.92] text-white select-none"
          onMouseEnter={() => setCursor('explore', 'FEEL')}
          onMouseLeave={resetCursor}
        >
          <div className="philosophy-line mb-3">GOOD DESIGN</div>
          <div className="philosophy-line mb-3 text-zinc-500 font-serif-editorial italic font-normal">
            SHOULD NOT JUST LOOK GOOD.
          </div>
          <div className="philosophy-line text-[#ff3b00] underline decoration-[#ff3b00]/40 underline-offset-8">
            IT SHOULD BE FELT.
          </div>
        </div>

        <p className="mt-12 max-w-xl mx-auto text-base sm:text-lg font-sans text-zinc-400 font-light leading-relaxed">
          We don't create passive websites or forgotten logos. We architect sensory visual ecosystems that provoke curiosity, demand authority, and transform digital visitors into lifelong advocates.
        </p>
      </div>
    </section>
  );
};
