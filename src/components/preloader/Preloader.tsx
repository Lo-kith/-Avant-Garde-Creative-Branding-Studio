import React, { useEffect, useState, useRef } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fast high-smooth digital counter simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const diff = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + diff, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100 && window.gsap) {
      const gsap = window.gsap;
      const tl = gsap.timeline({
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.display = 'none';
          }
          onComplete();
        }
      });

      tl.to(textRef.current, {
        y: -40,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.inOut'
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 1.1,
        ease: 'expo.inOut'
      });
    } else if (progress === 100) {
      setTimeout(() => {
        onComplete();
      }, 800);
    }
  }, [progress, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#08080a] p-8 md:p-16 text-[#f4f4f5] select-none"
    >
      {/* Top brand header */}
      <div className="flex justify-between items-center text-xs tracking-widest uppercase opacity-60 font-display">
        <span>AURA™ STUDIO</span>
        <span>TOKYO / BERLIN / NY</span>
      </div>

      {/* Center monumental counter & tagline */}
      <div ref={textRef} className="my-auto flex flex-col items-start space-y-4">
        <div className="flex items-baseline space-x-4">
          <span className="font-display text-7xl md:text-9xl font-extrabold tracking-tighter text-[#ff3b00]">
            {progress < 10 ? `0${progress}` : progress}
          </span>
          <span className="text-xl md:text-3xl font-light text-zinc-500 font-serif-editorial italic">
            % LOADING EXPERIENCE
          </span>
        </div>

        <div className="w-full max-w-xl h-[2px] bg-zinc-800 relative overflow-hidden rounded-full mt-4">
          <div
            className="absolute left-0 top-0 bottom-0 bg-[#ff3b00] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-sm font-sans tracking-wide text-zinc-400 max-w-md pt-2">
          Architecting impossible-to-ignore visual identities and digital flagships.
        </p>
      </div>

      {/* Bottom metadata footer */}
      <div className="flex justify-between items-center text-[10px] md:text-xs tracking-widest text-zinc-500 uppercase">
        <span>EST. 2021</span>
        <span>CREATIVE DIRECTION & SYSTEM ART</span>
      </div>
    </div>
  );
};
