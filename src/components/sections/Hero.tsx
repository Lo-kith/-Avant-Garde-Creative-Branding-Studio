import React, { useEffect, useRef } from 'react';
import { useCursor } from '../../context/CursorContext';
import { BRAND_DATA } from '../../data/brand';
import { ArrowDown, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreClick?: () => void;
  onNavigate?: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onNavigate }) => {
  const { setCursor, resetCursor } = useCursor();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Background Interactive Kinetic Particles Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onPointerMove);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric grid background lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 80;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particle connections & mouse attraction
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(255, 59, 0, ${0.35 * (1 - dist / 180)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 59, 0, ${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // GSAP Text Stagger Reveal
  useEffect(() => {
    if (window.gsap && titleRef.current) {
      const gsap = window.gsap;
      const words = titleRef.current.querySelectorAll('.hero-word');

      gsap.fromTo(
        words,
        { y: 120, opacity: 0, rotateX: -30 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: 'power4.out',
          delay: 0.2,
        }
      );
    }
  }, []);

  const headline = ["WE MAKE", "BRANDS", "IMPOSSIBLE", "TO IGNORE."];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 bg-noise overflow-hidden"
    >
      {/* Background Interactive Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 opacity-70" />

      {/* Subtle top metadata */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 text-xs tracking-widest uppercase font-display text-zinc-400">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-[#ff3b00] animate-pulse" />
          <span>AVANT-GARDE BRANDING STUDIO</span>
        </div>
        <div className="flex items-center space-x-6 text-zinc-500">
          <span>TOKYO</span>
          <span>BERLIN</span>
          <span>NEW YORK</span>
          <span>PARIS</span>
        </div>
      </div>

      {/* Main Headline (Oversized Editorial Typography) */}
      <div className="relative z-10 my-auto py-12">
        <h1
          ref={titleRef}
          className="font-display text-6xl sm:text-7xl md:text-9xl font-extrabold tracking-tighter uppercase leading-[0.88] text-white select-none"
        >
          {headline.map((line, lineIdx) => (
            <div key={lineIdx} className="overflow-hidden py-1">
              <span
                className={`hero-word inline-block transform transition-transform hover:text-[#ff3b00] duration-300 ${
                  lineIdx === 1 ? 'text-[#ff3b00] italic font-serif-editorial font-normal uppercase' : ''
                } ${lineIdx === 2 ? 'text-stroke text-stroke-hover' : ''}`}
                onMouseEnter={() => setCursor('explore', 'DISCOVER')}
                onMouseLeave={resetCursor}
              >
                {line}
              </span>
            </div>
          ))}
        </h1>

        {/* Paragraph & Hero Action Row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <p className="md:col-span-6 text-base sm:text-lg text-zinc-300 font-sans font-light leading-relaxed max-w-xl">
            AURA™ bridges high-fashion editorial art direction with cutting-edge front-end engineering. We forge unforgettable identities, sensory web flagships, and dynamic visual systems.
          </p>

          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-6">
            <button
              onClick={() => onNavigate && onNavigate('work')}
              onMouseEnter={() => setCursor('view', 'VIEW')}
              onMouseLeave={resetCursor}
              className="group relative px-8 py-4 bg-[#ff3b00] text-black font-display font-extrabold text-xs tracking-widest uppercase rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#ff3b00]/50"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>EXPLORE FEATURED WORK</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate && onNavigate('identity')}
              onMouseEnter={() => setCursor('hover', 'SYSTEM')}
              onMouseLeave={resetCursor}
              className="px-8 py-4 bg-transparent border border-white/20 hover:border-[#ff3b00] text-white hover:text-[#ff3b00] font-display font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300"
            >
              DESIGN SYSTEM LAB
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Stats Bar */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10 pt-6">
        <button
          onClick={onExploreClick}
          onMouseEnter={() => setCursor('hover', 'SCROLL')}
          onMouseLeave={resetCursor}
          className="flex items-center space-x-3 text-xs tracking-widest uppercase font-display text-zinc-400 hover:text-[#ff3b00] transition-colors"
        >
          <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center animate-bounce">
            <ArrowDown className="w-3.5 h-3.5 text-[#ff3b00]" />
          </div>
          <span>SCROLL TO UNCOVER</span>
        </button>

        <div className="flex items-center space-x-8 text-xs font-mono text-zinc-400">
          <div>
            <span className="text-[#ff3b00] font-bold">48+</span> DESIGN AWARDS
          </div>
          <div>
            <span className="text-white font-bold">$1.4B+</span> CLIENT VALUATION
          </div>
        </div>
      </div>
    </section>
  );
};
