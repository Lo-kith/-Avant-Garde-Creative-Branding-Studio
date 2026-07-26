import React, { useEffect, useRef } from 'react';
import { useCursor } from '../../context/CursorContext';
import { Quote } from 'lucide-react';

export const BrandStatement: React.FC = () => {
  const { setCursor, resetCursor } = useCursor();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.gsap && window.ScrollTrigger && textRef.current) {
      const gsap = window.gsap;
      const words = textRef.current.querySelectorAll('.statement-word');

      gsap.fromTo(
        words,
        { opacity: 0.15, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      );
    }
  }, []);

  const quoteLines = [
    "A brand is not what you say.",
    "It is what people remember.",
    "We architect identities that endure",
    "long after the screen fades to dark."
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 md:px-16 bg-[#09090b] border-t border-b border-zinc-800/80 overflow-hidden"
    >
      {/* Background Subtle Gradient Blur Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff3b00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header Tag */}
        <div className="flex items-center space-x-3 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-8">
          <Quote className="w-4 h-4" />
          <span>EDITORIAL MANIFESTO</span>
        </div>

        {/* Massive Editorial Quote text */}
        <div
          ref={textRef}
          className="font-display text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[1.05] text-white uppercase select-none"
          onMouseEnter={() => setCursor('explore', 'MANIFESTO')}
          onMouseLeave={resetCursor}
        >
          {quoteLines.map((line, lIdx) => (
            <div key={lIdx} className="mb-4 flex flex-wrap gap-x-4">
              {line.split(' ').map((word, wIdx) => (
                <span
                  key={wIdx}
                  className={`statement-word inline-block transition-colors duration-300 ${
                    word.toLowerCase() === 'remember.' || word.toLowerCase() === 'endure'
                      ? 'font-serif-editorial italic font-normal text-[#ff3b00]'
                      : ''
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Magazine Spread Metadata Row */}
        <div className="mt-16 pt-8 border-t border-zinc-800 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-mono text-zinc-400">
          <div>
            <span className="text-[#ff3b00]">01 / PHILOSOPHY</span>
            <p className="mt-2 text-zinc-400 font-sans text-sm leading-relaxed">
              Visual static is transient. True luxury brands are defined by singular artistic vision, tactile restraint, and emotional resonance.
            </p>
          </div>
          <div>
            <span className="text-[#ff3b00]">02 / METHODOLOGY</span>
            <p className="mt-2 text-zinc-400 font-sans text-sm leading-relaxed">
              We merge Swiss typography principles with avant-garde interactive shaders to construct digital products that command authority.
            </p>
          </div>
          <div>
            <span className="text-[#ff3b00]">03 / IMPACT</span>
            <p className="mt-2 text-zinc-400 font-sans text-sm leading-relaxed">
              Our bespoke visual systems generate over $1.4B in cumulative client valuation across Geneva, Tokyo, Berlin, and New York.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
