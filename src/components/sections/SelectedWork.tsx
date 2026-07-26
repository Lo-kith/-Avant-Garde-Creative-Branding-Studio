import React, { useState } from 'react';
import { PROJECTS } from '../../data/projects';
import type { Project } from '../../types';
import { useCursor } from '../../context/CursorContext';
import { ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { ProjectModal } from '../ui/ProjectModal';

interface SelectedWorkProps {
  onNavigate?: (page: string) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onNavigate }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { setCursor, resetCursor } = useCursor();

  return (
    <section className="relative py-32 bg-[#08080a] border-t border-zinc-800/80 overflow-hidden">
      {/* Background Section Title */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="flex items-center space-x-2 text-xs tracking-widest uppercase font-display text-[#ff3b00] mb-3">
            <Sparkles className="w-4 h-4" />
            <span>SELECTED WORK 2024–2026</span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tighter text-white uppercase">
            CINEMATIC CASES
          </h2>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => onNavigate && onNavigate('work')}
            onMouseEnter={() => setCursor('hover', 'ALL')}
            onMouseLeave={resetCursor}
            className="px-8 py-4 bg-white/10 hover:bg-[#ff3b00] text-white hover:text-black font-display font-extrabold text-xs tracking-widest uppercase rounded-full border border-white/20 hover:border-[#ff3b00] transition-all duration-300"
          >
            VIEW ALL PROJECTS ({PROJECTS.length})
          </button>
        </div>
      </div>

      {/* Cinematic Full-Bleed Project Sequence */}
      <div className="space-y-32">
        {PROJECTS.map((project, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setCursor('view', 'EXPLORE')}
              onMouseLeave={resetCursor}
              className="group relative cursor-pointer max-w-7xl mx-auto px-6 md:px-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual Image Container with Parallax Zoom */}
                <div
                  className={`lg:col-span-7 relative aspect-[16/10] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-900 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover filter contrast-110 transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  
                  {/* Subtle overlay gradient & award badge */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {project.award && (
                    <div className="absolute top-6 left-6 flex items-center space-x-2 px-4 py-2 bg-black/80 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-mono text-[#ff3b00]">
                      <Award className="w-3.5 h-3.5" />
                      <span>{project.award}</span>
                    </div>
                  )}

                  {/* Corner Expand Button */}
                  <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#ff3b00] text-black flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg shadow-[#ff3b00]/40">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>

                {/* Project Text Metadata */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isEven ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                  }`}
                >
                  <div className="flex items-baseline justify-between border-b border-zinc-800 pb-4">
                    <span className="font-mono text-4xl font-extrabold text-[#ff3b00]">
                      {project.number}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                      {project.year} // {project.client}
                    </span>
                  </div>

                  <h3 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tighter uppercase text-white group-hover:text-[#ff3b00] transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-sm font-sans text-zinc-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-mono text-zinc-400 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 flex items-center space-x-2 text-xs font-display font-extrabold text-[#ff3b00] tracking-widest uppercase group-hover:translate-x-2 transition-transform">
                    <span>CASE STUDY & METRICS</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Full Case Study Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};
