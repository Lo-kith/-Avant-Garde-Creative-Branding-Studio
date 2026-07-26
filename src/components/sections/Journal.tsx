import React, { useState } from 'react';
import { ARTICLES } from '../../data/articles';
import type { Article } from '../../types';
import { useCursor } from '../../context/CursorContext';
import { BookOpen, ArrowUpRight, Clock } from 'lucide-react';
import { ArticleModal } from '../ui/ArticleModal';

export const JournalSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const { setCursor, resetCursor } = useCursor();

  return (
    <section className="relative py-32 bg-[#09090b] border-t border-zinc-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-8 mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>THE EDITORIAL JOURNAL</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tighter text-white uppercase">
              THOUGHTS & MANIFESTOS
            </h2>
          </div>
          <p className="text-sm font-sans text-zinc-400 max-w-md">
            Our creative directors write on sensory brand strategy, neurodesign, variable fonts, and the space between identity and software.
          </p>
        </div>

        {/* Magazine Cover Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              onMouseEnter={() => setCursor('view', 'READ')}
              onMouseLeave={resetCursor}
              className="group cursor-pointer bg-zinc-950 border border-zinc-800/80 rounded-3xl overflow-hidden shadow-2xl hover:border-[#ff3b00] transition-all duration-500 flex flex-col justify-between"
            >
              {/* Cover Image Container */}
              <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-800 bg-zinc-900">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-mono text-[#ff3b00] uppercase">
                  {article.category}
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#ff3b00] text-black flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              {/* Article Typography Details */}
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center space-x-4 text-xs font-mono text-zinc-500">
                    <span>{article.date}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-[#ff3b00]" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tighter uppercase text-white group-hover:text-[#ff3b00] transition-colors leading-tight">
                    {article.title}
                  </h3>

                  <p className="text-sm font-sans text-zinc-400 line-clamp-3 leading-relaxed font-light">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-zinc-900 flex items-center justify-between text-xs font-display font-extrabold text-[#ff3b00] tracking-widest uppercase">
                  <span>READ ESSAY</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Article Modal */}
      {selectedArticle && (
        <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      )}
    </section>
  );
};
