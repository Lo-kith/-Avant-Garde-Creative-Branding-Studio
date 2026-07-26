import React, { useState } from 'react';
import { useCursor } from '../../context/CursorContext';
import { Sliders, Grid, Palette, Type, Activity, Image as ImageIcon } from 'lucide-react';

export const DesignSystemSection: React.FC = () => {
  const { setCursor, resetCursor } = useCursor();

  // Interactive state controls for design system demonstration
  const [activeTab, setActiveTab] = useState<'logo' | 'typography' | 'color' | 'grid' | 'motion' | 'imagery'>('logo');
  const [fontScale, setFontScale] = useState(64);
  const [letterSpacing, setLetterSpacing] = useState(-2);
  const [selectedAccent, setSelectedAccent] = useState('#ff3b00');
  const [logoShape, setLogoShape] = useState<'circle' | 'square' | 'diamond' | 'abstract'>('abstract');
  const [gridOverlay, setGridOverlay] = useState(true);

  const colors = [
    { name: 'Electric Orange', hex: '#ff3b00' },
    { name: 'Hyper Blue', hex: '#3b82f6' },
    { name: 'Neon Lime', hex: '#10b981' },
    { name: 'Haute Pink', hex: '#ec4899' },
    { name: 'Pure White', hex: '#ffffff' }
  ];

  return (
    <section className="relative py-32 bg-[#09090b] border-t border-zinc-800/80 overflow-hidden">
      {/* Dynamic Grid Overlay Lines if toggled */}
      {gridOverlay && (
        <div className="absolute inset-0 pointer-events-none z-0 grid grid-cols-6 md:grid-cols-12 gap-4 px-6 md:px-12 opacity-15">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-full border-r border-[#ff3b00]/30" />
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-zinc-800 pb-8 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>THE ANATOMY OF BRAND SYSTEMS</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tighter text-white uppercase">
              DESIGN SYSTEM LAB
            </h2>
          </div>
          <p className="text-sm font-sans text-zinc-400 max-w-md">
            Test and interact with our dynamic brand building engine. Adjust typography, vector physics, color swatches, and grid rules in real time.
          </p>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap gap-3 mb-12">
          {[
            { id: 'logo', label: '01 LOGO MORPH', icon: Sliders },
            { id: 'typography', label: '02 TYPOGRAPHY', icon: Type },
            { id: 'color', label: '03 COLOR PALETTE', icon: Palette },
            { id: 'grid', label: '04 GRID SYSTEM', icon: Grid },
            { id: 'motion', label: '05 MOTION CURVE', icon: Activity },
            { id: 'imagery', label: '06 ART DIRECTION', icon: ImageIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                onMouseEnter={() => setCursor('hover', 'TEST')}
                onMouseLeave={resetCursor}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-xs font-display font-extrabold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'bg-[#ff3b00] text-black shadow-lg shadow-[#ff3b00]/30 scale-105'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Lab Playground Canvas Container */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 md:p-12 min-h-[460px] flex flex-col justify-between shadow-2xl relative overflow-hidden">
          
          {/* 01 LOGO MORPH TAB */}
          {activeTab === 'logo' && (
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 my-auto">
              <div className="space-y-6 max-w-md">
                <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest">// KINETIC LOGO ENGINE</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase">RE-SHAPEABLE VECTOR SYMBOL</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Our logos are not static PNGs. They are dynamic vector algorithms that respond to viewport geometry, cursor proximity, and brand contexts.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {(['abstract', 'circle', 'square', 'diamond'] as const).map((shape) => (
                    <button
                      key={shape}
                      onClick={() => setLogoShape(shape)}
                      className={`px-4 py-2 text-xs font-mono uppercase rounded-lg border transition-all ${
                        logoShape === shape
                          ? 'border-[#ff3b00] bg-[#ff3b00]/20 text-white'
                          : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Interactive SVG Logo Display */}
              <div className="w-64 h-64 md:w-80 md:h-80 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center relative p-8 group">
                <svg viewBox="0 0 200 200" className="w-full h-full text-[#ff3b00] transition-all duration-700">
                  {logoShape === 'abstract' && (
                    <path
                      d="M100 20 L170 170 L30 170 Z M100 60 L140 140 L60 140 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      className="animate-pulse"
                    />
                  )}
                  {logoShape === 'circle' && (
                    <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="8" />
                  )}
                  {logoShape === 'square' && (
                    <rect x="30" y="30" width="140" height="140" fill="none" stroke="currentColor" strokeWidth="8" />
                  )}
                  {logoShape === 'diamond' && (
                    <polygon points="100,20 180,100 100,180 20,100" fill="none" stroke="currentColor" strokeWidth="8" />
                  )}
                </svg>
                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-zinc-500">VECTOR PREVIEW 1.0</div>
              </div>
            </div>
          )}

          {/* 02 TYPOGRAPHY TAB */}
          {activeTab === 'typography' && (
            <div className="flex flex-col lg:flex-row justify-between gap-12 my-auto">
              <div className="space-y-6 lg:w-1/3">
                <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest">// VARIABLE FONT ENGINE</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase">TYPOGRAPHIC SCALE & KERN</h3>
                
                {/* Font Size Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-zinc-400">
                    <span>FONT SIZE</span>
                    <span>{fontScale}PX</span>
                  </div>
                  <input
                    type="range"
                    min="32"
                    max="110"
                    value={fontScale}
                    onChange={(e) => setFontScale(Number(e.target.value))}
                    className="w-full accent-[#ff3b00]"
                  />
                </div>

                {/* Letter Spacing Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-zinc-400">
                    <span>LETTER SPACING</span>
                    <span>{letterSpacing}PX</span>
                  </div>
                  <input
                    type="range"
                    min="-6"
                    max="12"
                    value={letterSpacing}
                    onChange={(e) => setLetterSpacing(Number(e.target.value))}
                    className="w-full accent-[#ff3b00]"
                  />
                </div>
              </div>

              {/* Live Scaled Headline Display */}
              <div className="lg:w-2/3 bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex items-center justify-center overflow-hidden">
                <h2
                  className="font-display font-extrabold uppercase text-white transition-all duration-150 select-none text-center"
                  style={{
                    fontSize: `${fontScale}px`,
                    letterSpacing: `${letterSpacing}px`,
                    lineHeight: '0.9',
                  }}
                >
                  AURA <span className="text-[#ff3b00] italic font-serif-editorial">SYSTEM</span>
                </h2>
              </div>
            </div>
          )}

          {/* 03 COLOR PALETTE TAB */}
          {activeTab === 'color' && (
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 my-auto">
              <div className="space-y-6 max-w-md">
                <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest">// ATMOSPHERIC COLOR PALETTE</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase">DYNAMIC ACCENT SHIFT</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Select an accent token to see how the identity adapts its visual emphasis instantly across digital platforms.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  {colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setSelectedAccent(c.hex)}
                      className="group flex items-center space-x-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700"
                    >
                      <div className="w-5 h-5 rounded-full border border-white/20" style={{ backgroundColor: c.hex }} />
                      <span className="text-xs font-mono text-zinc-300">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-80 p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-6">
                <div className="text-xs font-mono text-zinc-500">LIVE SWATCH TOKEN</div>
                <div className="h-24 rounded-xl shadow-inner border border-white/10" style={{ backgroundColor: selectedAccent }} />
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-400">HEX CODE:</span>
                  <span className="text-white font-bold" style={{ color: selectedAccent }}>{selectedAccent}</span>
                </div>
              </div>
            </div>
          )}

          {/* 04 GRID SYSTEM TAB */}
          {activeTab === 'grid' && (
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 my-auto">
              <div className="space-y-6 max-w-md">
                <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest">// SACRED ARCHITECTURAL GRID</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase">SWISS GRID ALIGNMENT</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Toggle structural alignment lines to inspect how asymmetric layout compositions maintain mathematical tension.
                </p>
                <button
                  onClick={() => setGridOverlay(!gridOverlay)}
                  className={`px-6 py-3 rounded-full text-xs font-display font-bold tracking-wider uppercase border transition-all ${
                    gridOverlay ? 'bg-[#ff3b00] border-[#ff3b00] text-black' : 'bg-zinc-900 border-zinc-800 text-white'
                  }`}
                >
                  {gridOverlay ? 'HIDE OVERLAY LINES' : 'SHOW OVERLAY LINES'}
                </button>
              </div>

              <div className="w-full md:w-96 aspect-video bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative flex flex-col justify-between">
                <div className="text-xs font-mono text-[#ff3b00]">12-COLUMN BREAKPOINT: 1440PX</div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-16 bg-[#ff3b00]/20 rounded border border-[#ff3b00]/40 flex items-center justify-center text-[10px] font-mono text-white">COL 1</div>
                  <div className="h-16 bg-[#ff3b00]/20 rounded border border-[#ff3b00]/40 flex items-center justify-center text-[10px] font-mono text-white">COL 2</div>
                  <div className="h-16 bg-[#ff3b00]/20 rounded border border-[#ff3b00]/40 flex items-center justify-center text-[10px] font-mono text-white">COL 3</div>
                  <div className="h-16 bg-[#ff3b00]/20 rounded border border-[#ff3b00]/40 flex items-center justify-center text-[10px] font-mono text-white">COL 4</div>
                </div>
              </div>
            </div>
          )}

          {/* 05 MOTION CURVE TAB */}
          {activeTab === 'motion' && (
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 my-auto">
              <div className="space-y-6 max-w-md">
                <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest">// CUBIC-BEZIER PHYSICS</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase">CINEMATIC EASING CURVE</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Our custom GSAP animation curves use cubic-bezier(0.16, 1, 0.3, 1) for buttery, luxury micro-interactions.
                </p>
                <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-mono text-[#ff3b00]">
                  EASE: "expo.out" // DURATION: 1.2s
                </div>
              </div>

              <div className="w-full md:w-80 h-48 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center justify-center relative overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-[#ff3b00] animate-bounce shadow-lg shadow-[#ff3b00]/50" />
              </div>
            </div>
          )}

          {/* 06 ART DIRECTION TAB */}
          {activeTab === 'imagery' && (
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 my-auto">
              <div className="space-y-6 max-w-md">
                <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest">// EDITORIAL FILM ART DIRECTION</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase">HIGH-CONTRAST IMAGERY</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Combining high fashion photography with custom lens distortion shaders and tactile dark mode contrast.
                </p>
              </div>

              <div className="w-full md:w-96 aspect-video rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
                  alt="Editorial preview"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter grayscale"
                />
                <div className="absolute inset-0 bg-[#ff3b00]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-xs font-mono font-bold text-white bg-black/80 px-4 py-2 rounded-full uppercase">
                    FILTER: MONOCHROME LENS
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Lab Footer Metadata */}
          <div className="pt-6 border-t border-zinc-900 flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase">
            <span>AURA™ DESIGN SYSTEM V4.2</span>
            <span>SYSTEM STATE: ACTIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
};
