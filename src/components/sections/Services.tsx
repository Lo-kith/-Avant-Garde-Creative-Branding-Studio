import React, { useState } from 'react';
import { SERVICES } from '../../data/services';
import { useCursor } from '../../context/CursorContext';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const { setCursor, resetCursor } = useCursor();

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  return (
    <section className="relative py-32 bg-[#08080a] overflow-hidden">
      {/* Dynamic Background Image Reveal on Hover */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-all duration-700 ease-out opacity-25">
        <img
          key={activeService.id}
          src={activeService.previewImage}
          alt={activeService.title}
          className="w-full h-full object-cover filter grayscale contrast-125 transition-all duration-700 animate-fadeIn"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/90 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-8 mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>WHAT WE CREATE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tighter text-white uppercase">
              INTERACTIVE CAPABILITIES
            </h2>
          </div>
          <p className="text-sm font-sans text-zinc-400 max-w-md">
            No templates. No stock solutions. We forge bespoke visual identities and digital art flagships built for brand domination.
          </p>
        </div>

        {/* Full-Screen Interactive Service Accordion List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Service Title List */}
          <div className="lg:col-span-7 space-y-4">
            {SERVICES.map((service) => {
              const isSelected = activeServiceId === service.id;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => {
                    setActiveServiceId(service.id);
                    setCursor('view', 'EXPLORE');
                  }}
                  onMouseLeave={resetCursor}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`group relative p-8 rounded-2xl border transition-all duration-500 cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'bg-zinc-900/90 border-[#ff3b00] shadow-2xl shadow-[#ff3b00]/10 scale-[1.01]'
                      : 'bg-zinc-950/40 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/40'
                  }`}
                >
                  {/* Subtle hover accent bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 ${
                      isSelected ? 'bg-[#ff3b00]' : 'bg-transparent group-hover:bg-zinc-700'
                    }`}
                  />

                  <div className="flex items-start justify-between">
                    <div className="flex items-baseline space-x-6">
                      <span className="font-mono text-lg font-bold text-[#ff3b00]">
                        {service.number}
                      </span>
                      <h3
                        className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tighter uppercase transition-colors duration-300 ${
                          isSelected ? 'text-white' : 'text-zinc-400 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#ff3b00] border-[#ff3b00] text-black rotate-45'
                          : 'border-zinc-700 text-zinc-400 group-hover:border-white group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-sm font-sans leading-relaxed transition-all duration-300 ${
                      isSelected ? 'text-zinc-300 opacity-100 max-h-32' : 'text-zinc-500 max-h-0 opacity-0 lg:max-h-20 lg:opacity-70 overflow-hidden'
                    }`}
                  >
                    {service.subtitle}
                  </p>

                  <div className="mt-4 flex items-center space-x-2 text-[10px] tracking-widest font-mono text-[#ff3b00]">
                    <span>// {service.interactiveBadge}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detailed Service Preview Panel */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
              {/* Corner badge */}
              <div className="absolute top-6 right-6 px-3 py-1 bg-[#ff3b00]/10 border border-[#ff3b00]/30 rounded-full text-[10px] font-mono text-[#ff3b00] uppercase">
                ACTIVE SCENE {activeService.number}
              </div>

              {/* Service Thumbnail Visual */}
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-zinc-800">
                <img
                  src={activeService.previewImage}
                  alt={activeService.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <span className="font-display font-extrabold text-lg text-white">
                    {activeService.title}
                  </span>
                </div>
              </div>

              <p className="text-sm text-zinc-300 font-sans leading-relaxed mb-6">
                {activeService.description}
              </p>

              {/* Deliverables Checklist */}
              <div className="space-y-3 border-t border-zinc-800/80 pt-6">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                  KEY DELIVERABLES:
                </span>
                {activeService.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-xs text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-[#ff3b00] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
