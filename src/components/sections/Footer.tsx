import React from 'react';
import { BRAND_DATA } from '../../data/brand';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#08080a] border-t border-zinc-900 py-12 px-6 md:px-12 text-xs font-mono text-zinc-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <span className="font-display font-extrabold text-white text-lg tracking-tighter">
            {BRAND_DATA.name}
          </span>
          <span>© {new Date().getFullYear()} AURA™ CREATIVE LAB INC. ALL RIGHTS RESERVED.</span>
        </div>

        <div className="flex items-center space-x-6 text-zinc-400">
          <button onClick={() => onNavigate && onNavigate('home')} className="hover:text-white transition-colors">INDEX</button>
          <button onClick={() => onNavigate && onNavigate('work')} className="hover:text-white transition-colors">WORK</button>
          <button onClick={() => onNavigate && onNavigate('studio')} className="hover:text-white transition-colors">STUDIO</button>
          <button onClick={() => onNavigate && onNavigate('identity')} className="hover:text-white transition-colors">IDENTITY</button>
          <button onClick={() => onNavigate && onNavigate('journal')} className="hover:text-white transition-colors">JOURNAL</button>
        </div>

        <div className="text-[#ff3b00]">
          TOKYO / BERLIN / NEW YORK / PARIS
        </div>
      </div>
    </footer>
  );
};
