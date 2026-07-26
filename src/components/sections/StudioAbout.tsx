import React from 'react';
import { BRAND_DATA } from '../../data/brand';
import { useCursor } from '../../context/CursorContext';
import { Compass, Globe2, Sparkles, Target } from 'lucide-react';

export const StudioAbout: React.FC = () => {
  const { setCursor, resetCursor } = useCursor();

  const team = [
    { name: 'Elena Vance', role: 'Executive Creative Director', loc: 'TOKYO' },
    { name: 'Kenji Takahashi', role: 'Head of Brand Strategy', loc: 'BERLIN' },
    { name: 'Marcus Thorne', role: 'Lead Creative Engineer', loc: 'NEW YORK' },
    { name: 'Sophia Laurent', role: 'Design Director', loc: 'PARIS' },
  ];

  return (
    <section className="relative py-32 bg-[#08080a] border-t border-zinc-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Asymmetric Magazine Spread Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-2 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-3">
              <Compass className="w-4 h-4" />
              <span>STUDIO ATELIER & CREATIVE PROVENANCE</span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tighter text-white uppercase leading-[0.92]">
              THE ARCHITECTS <br />
              <span className="text-[#ff3b00] italic font-serif-editorial font-normal">OF MEMORY.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6 pt-4">
            <p className="text-base text-zinc-300 font-sans leading-relaxed font-light">
              Founded in 2021, AURA™ is an independent creative studio operating at the intersection of high-art graphic design, luxury brand positioning, and experimental frontend code.
            </p>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              We work with visionary watchmakers, structural architects, fashion maisons, and technology pioneers who refuse to blend into digital noise.
            </p>
          </div>
        </div>

        {/* Global Hubs & Locations Grid */}
        <div className="mb-24 p-10 bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-6 mb-8 text-xs font-mono text-zinc-500 uppercase">
            <div className="flex items-center space-x-2">
              <Globe2 className="w-4 h-4 text-[#ff3b00]" />
              <span>GLOBAL STUDIO NETWORK</span>
            </div>
            <span>4 CREATIVE HUBS</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {BRAND_DATA.locations.map((loc, idx) => (
              <div
                key={loc}
                onMouseEnter={() => setCursor('hover', loc)}
                onMouseLeave={resetCursor}
                className="group space-y-2 cursor-pointer border-l-2 border-zinc-800 hover:border-[#ff3b00] pl-4 transition-colors"
              >
                <div className="text-xs font-mono text-zinc-500">HUB 0{idx + 1}</div>
                <div className="font-display font-extrabold text-2xl md:text-3xl text-white group-hover:text-[#ff3b00] transition-colors">
                  {loc}
                </div>
                <div className="text-[10px] font-mono text-zinc-400">ACTIVE CREATIVE LAB</div>
              </div>
            ))}
          </div>
        </div>

        {/* Asymmetric Studio Visual & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Studio Visual Image */}
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl group">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
              alt="Studio Atelier"
              className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
              <div>
                <span className="text-xs font-mono text-[#ff3b00] uppercase">// THE ATELIER</span>
                <div className="font-display font-bold text-xl text-white">TOKYO & BERLIN HEADQUARTERS</div>
              </div>
            </div>
          </div>

          {/* Right Team & Approach Pillars */}
          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <div className="flex items-center space-x-2 text-xs font-mono text-[#ff3b00] uppercase">
              <Target className="w-4 h-4" />
              <span>OUR DIRECTING PRINCIPLES</span>
            </div>

            <div className="space-y-4">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between p-4 bg-zinc-900/60 border border-zinc-800/80 rounded-2xl hover:border-zinc-700 transition-colors"
                >
                  <div>
                    <div className="font-display font-bold text-lg text-white">{member.name}</div>
                    <div className="text-xs font-mono text-zinc-400">{member.role}</div>
                  </div>
                  <span className="text-xs font-mono text-[#ff3b00] bg-[#ff3b00]/10 px-3 py-1 rounded-full">
                    {member.loc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
