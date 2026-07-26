import React, { useState } from 'react';
import { EXPERIMENTS } from '../../data/experiments';
import { useCursor } from '../../context/CursorContext';
import { MagneticText } from '../reactbits/MagneticText';
import { Card3DTilt } from '../reactbits/Card3DTilt';
import { KineticMarquee } from '../reactbits/KineticMarquee';
import { Terminal, Zap, RefreshCw, Eye } from 'lucide-react';

export const InteractiveExperiments: React.FC = () => {
  const { setCursor, resetCursor } = useCursor();
  const [activeExpId, setActiveExpId] = useState<string>('exp-1');

  const marqueeItems = [
    'BRAND IDENTITY',
    'DIGITAL EXPERIENCES',
    'VISUAL SYSTEMS',
    'CREATIVE DEVELOPMENT',
    'AURA™ LABS'
  ];

  return (
    <section className="relative py-32 bg-[#09090b] border-t border-zinc-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex items-center space-x-2 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-3">
          <Zap className="w-4 h-4" />
          <span>REACT BITS & DIGITAL ART PLAYGROUND</span>
        </div>
        <h2 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tighter text-white uppercase">
          WE LIKE TO EXPERIMENT.
        </h2>
        <p className="mt-4 text-base text-zinc-400 max-w-xl font-sans">
          A sandbox of kinetic interactions, vector physics, fragment shaders, and experimental micro-UI components built in React and GSAP.
        </p>
      </div>

      {/* Marquee Infinite Motion Strip */}
      <div className="mb-20">
        <KineticMarquee items={marqueeItems} />
      </div>

      {/* Grid of Interactive Playground Modules */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Module 1: Magnetic Typography Card */}
        <Card3DTilt className="h-full">
          <div
            onMouseEnter={() => setCursor('explore', 'MAGNETIC')}
            onMouseLeave={resetCursor}
            className="h-full bg-zinc-950 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#ff3b00] transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>01 / MAGNETIC TYPE</span>
              <Terminal className="w-4 h-4 text-[#ff3b00]" />
            </div>

            <div className="my-12 text-center">
              <MagneticText
                text="HOVER ME"
                className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tighter hover:text-[#ff3b00]"
              />
              <p className="text-xs font-mono text-zinc-400 mt-4">// CURSOR GRAVITY DISPLACEMENT</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-zinc-900 rounded-full text-[10px] font-mono text-zinc-400">PHYSICS</span>
              <span className="px-3 py-1 bg-zinc-900 rounded-full text-[10px] font-mono text-zinc-400">GSAP LERP</span>
            </div>
          </div>
        </Card3DTilt>

        {/* Module 2: Liquid Particle Simulation Card */}
        <Card3DTilt className="h-full">
          <div
            onMouseEnter={() => setCursor('explore', 'RIPPLE')}
            onMouseLeave={resetCursor}
            className="h-full bg-zinc-950 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#ff3b00] transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>02 / RIPPLE CANVAS</span>
              <RefreshCw className="w-4 h-4 text-[#ff3b00] animate-spin" style={{ animationDuration: '6s' }} />
            </div>

            <div className="my-12 flex flex-col items-center justify-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-[#ff3b00]/10 border border-[#ff3b00] flex items-center justify-center relative group-hover:scale-110 transition-transform">
                <div className="w-12 h-12 rounded-full bg-[#ff3b00] animate-ping opacity-40" />
                <span className="absolute font-mono text-xs font-bold text-white">FLUID</span>
              </div>
              <p className="text-xs font-mono text-zinc-400 text-center">// TURBULENCE SIMULATION</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-zinc-900 rounded-full text-[10px] font-mono text-zinc-400">CANVAS 2D</span>
              <span className="px-3 py-1 bg-zinc-900 rounded-full text-[10px] font-mono text-zinc-400">MATH</span>
            </div>
          </div>
        </Card3DTilt>

        {/* Module 3: Masked Image Aperture Reveal */}
        <Card3DTilt className="h-full">
          <div
            onMouseEnter={() => setCursor('view', 'MASK')}
            onMouseLeave={resetCursor}
            className="h-full bg-zinc-950 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#ff3b00] transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>03 / MASKED APERTURE</span>
              <Eye className="w-4 h-4 text-[#ff3b00]" />
            </div>

            <div className="my-8 relative aspect-video rounded-xl overflow-hidden border border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop"
                alt="Masked reveal"
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/60 group-hover:bg-transparent transition-colors flex items-center justify-center">
                <span className="text-xs font-mono text-white bg-black/80 px-3 py-1 rounded-full border border-white/20">
                  HOVER TO DE-MASK
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-zinc-900 rounded-full text-[10px] font-mono text-zinc-400">IMAGE MASK</span>
              <span className="px-3 py-1 bg-zinc-900 rounded-full text-[10px] font-mono text-zinc-400">SHADER</span>
            </div>
          </div>
        </Card3DTilt>

      </div>
    </section>
  );
};
