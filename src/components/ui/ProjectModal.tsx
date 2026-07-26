import React, { useEffect } from 'react';
import type { Project } from '../../types';
import { X, ArrowLeft, ExternalLink, Award, CheckCircle2 } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/90 backdrop-blur-2xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-[#09090b] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl my-auto text-white">
        
        {/* Top Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800">
          <button
            onClick={onClose}
            onMouseEnter={() => setCursor('hover', 'BACK')}
            onMouseLeave={resetCursor}
            className="flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO WORK</span>
          </button>

          <div className="flex items-center space-x-4">
            <span className="text-xs font-mono text-[#ff3b00] uppercase font-bold">
              {project.number} // {project.client}
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-zinc-800 text-white flex items-center justify-center hover:bg-[#ff3b00] hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-zinc-800">
          <img src={project.heroImage} alt={project.title} className="w-full h-full object-cover filter contrast-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
        </div>

        {/* Details Container */}
        <div className="p-8 md:p-16 space-y-12">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#ff3b00] uppercase">
              <span className="px-3 py-1 bg-[#ff3b00]/10 border border-[#ff3b00]/30 rounded-full">{project.category}</span>
              {project.award && (
                <span className="flex items-center space-x-1 text-white bg-zinc-800 px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5 text-[#ff3b00]" />
                  <span>{project.award}</span>
                </span>
              )}
            </div>

            <h1 className="font-display text-4xl sm:text-7xl font-extrabold tracking-tighter uppercase leading-[0.95]">
              {project.title}
            </h1>
          </div>

          {/* Key Metrics Row */}
          {project.stats && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-8 bg-zinc-950 border border-zinc-800 rounded-2xl">
              {project.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1 border-l-2 border-[#ff3b00] pl-4">
                  <div className="font-display text-3xl font-extrabold text-[#ff3b00]">{stat.value}</div>
                  <div className="text-xs font-mono text-zinc-400 uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="space-y-3 p-6 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl">
              <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest block">// THE CHALLENGE</span>
              <p className="text-sm font-sans text-zinc-300 leading-relaxed font-light">{project.challenge}</p>
            </div>

            <div className="space-y-3 p-6 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl">
              <span className="text-xs font-mono text-[#ff3b00] uppercase tracking-widest block">// OUR SOLUTION</span>
              <p className="text-sm font-sans text-zinc-300 leading-relaxed font-light">{project.solution}</p>
            </div>
          </div>

          {/* Project Gallery Images */}
          <div className="space-y-6">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">VISUAL SYSTEM GALLERY</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.galleryImages.map((imgUrl, idx) => (
                <div key={idx} className="aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800">
                  <img src={imgUrl} alt={`${project.title} gallery ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables Tags */}
          <div className="pt-8 border-t border-zinc-800 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono text-zinc-400 uppercase">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
