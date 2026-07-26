import React, { useState, useEffect } from 'react';
import { useCursor } from '../../context/CursorContext';
import { BRAND_DATA } from '../../data/brand';

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'INDEX' },
    { id: 'work', label: 'WORK' },
    { id: 'studio', label: 'STUDIO' },
    { id: 'identity', label: 'IDENTITY' },
    { id: 'journal', label: 'JOURNAL' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[5000] transition-all duration-500 ease-out ${
          scrolled
            ? 'py-4 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl'
            : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            onMouseEnter={() => setCursor('hover', 'HOME')}
            onMouseLeave={resetCursor}
            className="group flex items-center space-x-3 text-left focus:outline-none"
          >
            <div className="h-4 w-4 rounded-full bg-[#ff3b00] group-hover:scale-125 transition-transform duration-300 shadow-sm shadow-[#ff3b00]/50" />
            <span className="font-display font-extrabold text-xl md:text-2xl tracking-tighter text-white group-hover:text-[#ff3b00] transition-colors">
              {BRAND_DATA.name}
            </span>
            <span className="hidden sm:inline-block text-[10px] tracking-widest text-zinc-500 font-mono pl-2 border-l border-zinc-800">
              CREATIVE LAB
            </span>
          </button>

          {/* Desktop Right Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => setCursor('hover')}
                  onMouseLeave={resetCursor}
                  className={`relative text-xs tracking-widest uppercase font-display font-semibold transition-colors duration-300 py-1 ${
                    isActive ? 'text-[#ff3b00]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff3b00] rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}

            {/* Direct CTA Button */}
            <button
              onClick={() => handleNavClick('contact')}
              onMouseEnter={() => setCursor('hover', 'TALK')}
              onMouseLeave={resetCursor}
              className="ml-4 px-5 py-2 text-xs font-extrabold tracking-wider uppercase font-display bg-white/10 hover:bg-[#ff3b00] text-white hover:text-black rounded-full border border-white/20 hover:border-[#ff3b00] transition-all duration-300 transform hover:scale-105"
            >
              START PROJECT
            </button>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none z-[5001]"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-[2px] bg-white transition-transform duration-300 ${
                mobileOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-6 h-[2px] bg-[#ff3b00] transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-transform duration-300 ${
                mobileOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Fullscreen Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[4999] bg-[#09090b] flex flex-col justify-between p-8 pt-28 md:hidden animate-fadeIn">
          <div className="flex flex-col space-y-6">
            {navItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-left flex items-baseline space-x-4 text-4xl font-display font-extrabold tracking-tighter text-white hover:text-[#ff3b00] transition-colors"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <span className="text-sm font-mono text-zinc-600">0{idx + 1}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-8 border-t border-zinc-800 space-y-3 text-xs tracking-widest uppercase text-zinc-500">
            <div>TOKYO / BERLIN / NEW YORK / PARIS</div>
            <div className="text-[#ff3b00]">{BRAND_DATA.contactEmail}</div>
          </div>
        </div>
      )}
    </>
  );
};
