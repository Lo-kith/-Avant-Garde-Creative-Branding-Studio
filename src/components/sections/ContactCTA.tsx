import React, { useState } from 'react';
import { BRAND_DATA } from '../../data/brand';
import { useCursor } from '../../context/CursorContext';
import { ContactModal } from '../ui/ContactModal';
import { ArrowUpRight, Mail } from 'lucide-react';

export const ContactCTA: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  return (
    <section className="relative py-32 bg-[#09090b] border-t border-zinc-800/80 overflow-hidden">
      {/* Background Interactive Radial Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,59,0,0.18)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#ff3b00] uppercase tracking-widest mb-6">
          <span>// INITIATE COLLABORATION</span>
        </div>

        {/* Oversized Interactive Headline */}
        <h2
          onMouseEnter={() => setCursor('explore', 'TALK')}
          onMouseLeave={resetCursor}
          className="font-display text-5xl sm:text-7xl md:text-9xl font-extrabold tracking-tighter uppercase leading-[0.88] text-white hover:text-[#ff3b00] transition-colors duration-500 max-w-5xl select-none"
        >
          LET'S MAKE <br />
          <span className="font-serif-editorial italic font-normal text-stroke text-stroke-accent hover:text-white">
            SOMETHING
          </span> <br />
          UNFORGETTABLE.
        </h2>

        {/* Interactive Magnetic CTA Button */}
        <div className="mt-12">
          <button
            onClick={() => setModalOpen(true)}
            onMouseEnter={() => setCursor('hover', 'CLICK')}
            onMouseLeave={resetCursor}
            className="group relative inline-flex items-center space-x-4 px-10 py-6 bg-[#ff3b00] text-black font-display font-extrabold text-sm tracking-widest uppercase rounded-full shadow-2xl shadow-[#ff3b00]/40 transform hover:scale-105 transition-all duration-300"
          >
            <span>START A PROJECT</span>
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-5 h-5 text-[#ff3b00]" />
            </div>
          </button>
        </div>

        {/* Social Links Row */}
        <div className="mt-24 pt-12 border-t border-zinc-800/80 w-full flex flex-wrap items-center justify-between gap-6 text-xs font-mono">
          <div className="flex items-center space-x-2 text-zinc-400">
            <Mail className="w-4 h-4 text-[#ff3b00]" />
            <a href={`mailto:${BRAND_DATA.contactEmail}`} className="hover:text-white transition-colors">
              {BRAND_DATA.contactEmail}
            </a>
          </div>

          <div className="flex items-center space-x-8 text-zinc-400 uppercase tracking-widest">
            <a href={BRAND_DATA.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-[#ff3b00] transition-colors flex items-center space-x-1.5">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              <span>INSTAGRAM</span>
            </a>
            <a href={BRAND_DATA.socials.behance} target="_blank" rel="noreferrer" className="hover:text-[#ff3b00] transition-colors flex items-center space-x-1.5">
              <span>BEHANCE</span>
            </a>
            <a href={BRAND_DATA.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#ff3b00] transition-colors flex items-center space-x-1.5">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.239-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              <span>LINKEDIN</span>
            </a>
            <a href={BRAND_DATA.socials.twitter} target="_blank" rel="noreferrer" className="hover:text-[#ff3b00] transition-colors flex items-center space-x-1.5">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              <span>TWITTER / X</span>
            </a>
          </div>
        </div>
      </div>

      {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
    </section>
  );
};
