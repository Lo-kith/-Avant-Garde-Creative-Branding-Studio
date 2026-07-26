import React, { useEffect } from 'react';
import type { Article } from '../../types';
import { X, Clock, Calendar, Share2, ArrowLeft } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';

interface ArticleModalProps {
  article: Article;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/90 backdrop-blur-2xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#09090b] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl my-auto text-white">
        
        {/* Top Sticky Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800">
          <button
            onClick={onClose}
            onMouseEnter={() => setCursor('hover', 'BACK')}
            onMouseLeave={resetCursor}
            className="flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO JOURNAL</span>
          </button>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => alert('Article link copied to clipboard!')}
              className="p-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-zinc-800 text-white flex items-center justify-center hover:bg-[#ff3b00] hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Cover Image */}
        <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-zinc-800">
          <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover filter contrast-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
        </div>

        {/* Article Content Container */}
        <div className="p-8 md:p-16 space-y-8">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#ff3b00] uppercase tracking-widest">
            <span className="px-3 py-1 bg-[#ff3b00]/10 border border-[#ff3b00]/30 rounded-full">{article.category}</span>
            <div className="flex items-center space-x-1 text-zinc-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center space-x-1 text-zinc-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tighter uppercase leading-[0.95]">
            {article.title}
          </h1>

          {/* Author info row */}
          <div className="flex items-center space-x-4 py-4 border-y border-zinc-800">
            <img src={article.author.avatar} alt={article.author.name} className="w-12 h-12 rounded-full object-cover border border-zinc-700" />
            <div>
              <div className="font-display font-bold text-sm text-white">{article.author.name}</div>
              <div className="text-xs font-mono text-zinc-500 uppercase">{article.author.role}</div>
            </div>
          </div>

          <p className="text-lg font-serif-editorial italic text-zinc-300 border-l-2 border-[#ff3b00] pl-6 py-2 leading-relaxed">
            "{article.excerpt}"
          </p>

          {/* Article Body Paragraphs */}
          <div className="space-y-6 text-base font-sans text-zinc-300 leading-relaxed font-light">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Article Tags */}
          <div className="pt-8 border-t border-zinc-800 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono text-zinc-400 uppercase">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
